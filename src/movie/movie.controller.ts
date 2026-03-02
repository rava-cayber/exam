import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Req,
  UseGuards,
  ParseIntPipe,
  BadRequestException,
  UseInterceptors,
  UploadedFile,
  Res,
  NotFoundException,
} from '@nestjs/common';
import { MovieService } from './movie.service';
import { CreateMovieDto } from './dto/movie.dto';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../core/decorators/roles.decorator';
import { RolesGuard } from '../core/guards/roles.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { existsSync, mkdirSync, statSync, createReadStream } from 'fs';
import { extname, join } from 'path';
import { ApiBody, ApiConsumes, ApiOkResponse, ApiParam, ApiProduces } from '@nestjs/swagger';
import type { Response } from 'express';

@Controller('movies')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  @Post()
  @Roles('admin')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string', example: 'Movie Title' },
        slug: { type: 'string', example: 'movie-title' },
        description: { type: 'string', example: 'A great movie' },
        releaseYear: { type: 'number', example: 2023 },
        durationMinutes: { type: 'number', example: 120 },
        posterUrl: { type: 'string', example: 'https://example.com/poster.png' },
        rating: { type: 'number', example: 8.5 },
        subscriptionType: {
          type: 'string',
          enum: ['free', 'premium'],
          example: 'free',
        },
        viewCount: { type: 'number', example: 100 },
        quality: {
          type: 'string',
          enum: ['Q240p', 'Q360p', 'Q480p', 'Q720p', 'Q1080p', 'Q4K'],
          example: 'Q720p',
        },
        language: { type: 'string', example: 'uz' },
        file: { type: 'string', format: 'binary' },
      },
      required: ['title', 'slug', 'releaseYear', 'durationMinutes', 'file'],
    },
  })
  @UseInterceptors(
    FileInterceptor('file', {
      fileFilter: (_req, file, cb) => {
        if (!file.mimetype.startsWith('video/')) {
          return cb(new BadRequestException('Only video files are allowed'), false);
        }
        cb(null, true);
      },
      storage: diskStorage({
        destination: (_req, _file, cb) => {
          const uploadDir = join(process.cwd(), 'src', 'uploads', 'movies');
          if (!existsSync(uploadDir)) {
            mkdirSync(uploadDir, { recursive: true });
          }
          cb(null, uploadDir);
        },
        filename: (_req, file, cb) => {
          const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
          cb(null, `movie-${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  create(@Req() req: any, @Body() dto: CreateMovieDto, @UploadedFile() file: any) {
    const createdBy = dto.createdBy ?? req.user?.userId;
    if (!createdBy) {
      throw new BadRequestException('createdBy is required');
    }

    const quality = (req.body?.quality as string) || 'Q720p';
    const language = (req.body?.language as string) || 'uz';
    const allowedQualities = ['Q240p', 'Q360p', 'Q480p', 'Q720p', 'Q1080p', 'Q4K'];
    if (!allowedQualities.includes(quality)) {
      throw new BadRequestException('Invalid quality');
    }

    dto.createdBy = Number(createdBy);
    return this.movieService.create(dto, file, { quality, language });
  }

  @Get()
  @Roles('user', 'admin')
  findAll(@Req() req: any) {
    const userId = req.user?.userId ?? null;
    return this.movieService.findAll(userId);
  }

  @Get(':id')
  @Roles('user', 'admin')
  findOne(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    const userId = req.user?.userId ?? null;
    return this.movieService.findOne(id, userId);
  }

  @Get(':id/stream')
  @Roles('user', 'admin')
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiProduces('video/mp4')
  @ApiOkResponse({
    description: 'Streams movie video content',
    schema: { type: 'string', format: 'binary' },
  })
  async stream(
    @Req() req: any,
    @Res() res: Response,
    @Param('id', ParseIntPipe) id: number,
  ) {
    const userId = req.user?.userId ?? null;
    const movie = await this.movieService.findOne(id, userId);
    if (!movie) {
      throw new NotFoundException('Movie not found');
    }
    const existingFile = movie.files?.find((movieFile: any) => {
      const relativePath = movieFile.fileUrl.replace(/^\/uploads\//, '');
      const candidatePath = join(process.cwd(), 'src', 'uploads', relativePath);
      return existsSync(candidatePath);
    });

    if (!existingFile) {
      throw new NotFoundException('Movie file not found');
    }

    const relativePath = existingFile.fileUrl.replace(/^\/uploads\//, '');
    const filePath = join(process.cwd(), 'src', 'uploads', relativePath);

    if (!existsSync(filePath)) {
      throw new NotFoundException('Movie file not found');
    }

    const stat = statSync(filePath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunkSize = end - start + 1;
      const fileStream = createReadStream(filePath, { start, end });
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': 'video/mp4',
      });
      fileStream.pipe(res);
      return;
    }

    res.writeHead(200, {
      'Accept-Ranges': 'bytes',
      'Content-Length': fileSize,
      'Content-Type': 'video/mp4',
    });
    createReadStream(filePath).pipe(res);
  }

  @Put(':id')
  @Roles('admin')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateMovieDto) {
    return this.movieService.update(id, dto);
  }

  @Delete(':id')
  @Roles('admin')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.movieService.remove(id);
  }
}


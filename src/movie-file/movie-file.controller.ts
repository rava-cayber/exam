import { BadRequestException, Controller, Get, Post, Body, Param, Put, Delete, UploadedFile, UseInterceptors, ParseIntPipe } from '@nestjs/common';
import { MovieFileService } from './movie-file.service';
import { CreateMovieFileDto } from './dto/movie-file.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { existsSync, mkdirSync } from 'fs';
import { extname, join } from 'path';
import { ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';

@Controller('movie-files')
export class MovieFileController {
  constructor(private readonly movieFileService: MovieFileService) {}

  @Post()
  create(@Body() dto: CreateMovieFileDto) {
    return this.movieFileService.create(dto);
  }

  @Get()
  findAll() {
    return this.movieFileService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.movieFileService.findOne(id);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateMovieFileDto) {
    return this.movieFileService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.movieFileService.remove(id);
  }

  @Post('upload')
  @ApiOperation({ summary: 'Upload a movie file into uploads/movies' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
      },
      required: ['file'],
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
  uploadMovie(@UploadedFile() file: any) {
    return {
      message: 'Movie uploaded successfully',
      filename: file.filename,
      fileUrl: `/uploads/movies/${file.filename}`,
    };
  }
}


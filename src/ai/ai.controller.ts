import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AiAuthGuard } from './ai-auth.guard';
import { AiService } from './ai.service';
import { DraftProdukDto } from './dto/draft-produk.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('draft-produk')
  @UseGuards(AiAuthGuard)
  async draftProduk(@Body() dto: DraftProdukDto) {
    return this.aiService.generateDraftProduk(dto.prompt);
  }
}
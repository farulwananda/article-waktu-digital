'use client';

import React, { useMemo, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

/**
 * Constants untuk options
 * Didefinisikan di luar component untuk menghindari re-creation setiap render
 */
const AUDIENCE_OPTIONS = [
  { value: 'umum', label: 'Umum' },
  { value: 'pelajar', label: 'Pelajar/Mahasiswa' },
  { value: 'profesional', label: 'Profesional' },
  { value: 'pengusaha', label: 'Pengusaha' },
  { value: 'orang tua', label: 'Orang Tua' },
] as const;

const TONE_OPTIONS = [
  { value: 'profesional', label: 'Profesional' },
  { value: 'kasual', label: 'Kasual' },
  { value: 'formal', label: 'Formal' },
  { value: 'akademis', label: 'Akademis' },
  { value: 'bersahabat', label: 'Bersahabat' },
  { value: 'persuasif', label: 'Persuasif' },
] as const;

const WORD_COUNT_OPTIONS = [
  { value: 500, label: '500 Kata' },
  { value: 800, label: '800 Kata' },
  { value: 1200, label: '1200 Kata' },
] as const;

type Audience = (typeof AUDIENCE_OPTIONS)[number]['value'];
type Tone = (typeof TONE_OPTIONS)[number]['value'];
type WordCount = (typeof WORD_COUNT_OPTIONS)[number]['value'];

export interface FormInputProps {
  topic: string;
  setTopic: (value: string) => void;
  audience: Audience;
  setAudience: (value: Audience) => void;
  tone: Tone;
  setTone: (value: Tone) => void;
  wordCount: WordCount;
  setWordCount: (value: WordCount) => void;
  mainKeyword: string;
  setMainKeyword: (value: string) => void;
  secondaryKeywords: string;
  setSecondaryKeywords: (value: string) => void;
  errors?: FormErrors;
}

export interface FormErrors {
  topic?: string;
  audience?: string;
  tone?: string;
  wordCount?: string;
  mainKeyword?: string;
  secondaryKeywords?: string;
}

/**
 * FormInput Component dengan validation support
 * Menggunakan React.memo untuk optimasi performance
 */
const FormInput = React.memo(function FormInput({
  topic,
  setTopic,
  audience,
  setAudience,
  tone,
  setTone,
  wordCount,
  setWordCount,
  mainKeyword,
  setMainKeyword,
  secondaryKeywords,
  setSecondaryKeywords,
  errors = {},
}: FormInputProps) {
  // Memoize handlers untuk menghindari re-creation
  const handleTopicChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setTopic(e.target.value);
    },
    [setTopic]
  );

  const handleMainKeywordChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setMainKeyword(e.target.value);
    },
    [setMainKeyword]
  );

  const handleSecondaryKeywordsChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSecondaryKeywords(e.target.value);
    },
    [setSecondaryKeywords]
  );

  return (
    <div className="space-y-4">
      {/* Topic Input */}
      <div className="space-y-2">
        <Label htmlFor="topic">
          Topik Artikel <span className="text-destructive">*</span>
        </Label>
        <Input
          id="topic"
          value={topic}
          onChange={handleTopicChange}
          placeholder="Contoh: Manfaat tidur yang cukup untuk kesehatan"
          error={!!errors.topic}
          errorMessage={errors.topic}
          aria-required="true"
        />
      </div>

      {/* Audience & Tone Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="audience">
            Target Pembaca <span className="text-destructive">*</span>
          </Label>
          <Select value={audience} onValueChange={setAudience}>
            <SelectTrigger id="audience" aria-required="true">
              <SelectValue placeholder="Pilih target pembaca" />
            </SelectTrigger>
            <SelectContent>
              {AUDIENCE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.audience && (
            <p className="text-sm text-red-600 font-['Patrick_Hand']" role="alert">
              {errors.audience}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="tone">
            Gaya Bahasa <span className="text-destructive">*</span>
          </Label>
          <Select value={tone} onValueChange={setTone}>
            <SelectTrigger id="tone" aria-required="true">
              <SelectValue placeholder="Pilih gaya bahasa" />
            </SelectTrigger>
            <SelectContent>
              {TONE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.tone && (
            <p className="text-sm text-red-600 font-['Patrick_Hand']" role="alert">
              {errors.tone}
            </p>
          )}
        </div>
      </div>

      {/* Word Count */}
      <div className="space-y-2">
        <Label htmlFor="wordCount">
          Jumlah Kata <span className="text-destructive">*</span>
        </Label>
        <Select value={wordCount.toString()} onValueChange={(v) => setWordCount(Number(v) as WordCount)}>
          <SelectTrigger id="wordCount" className="w-full sm:w-40" aria-required="true">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {WORD_COUNT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value.toString()}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.wordCount && (
          <p className="text-sm text-red-600 font-['Patrick_Hand']" role="alert">
            {errors.wordCount}
          </p>
        )}
      </div>

      {/* Main Keyword */}
      <div className="space-y-2">
        <Label htmlFor="mainKeyword">
          Kata Kunci Utama <span className="text-destructive">*</span>
        </Label>
        <Input
          id="mainKeyword"
          value={mainKeyword}
          onChange={handleMainKeywordChange}
          placeholder="Contoh: manfaat tidur"
          error={!!errors.mainKeyword}
          errorMessage={errors.mainKeyword}
          aria-required="true"
        />
      </div>

      {/* Secondary Keywords */}
      <div className="space-y-2">
        <Label htmlFor="secondaryKeywords">
          Kata Kunci Tambahan <span className="text-destructive">*</span>
        </Label>
        <Input
          id="secondaryKeywords"
          value={secondaryKeywords}
          onChange={handleSecondaryKeywordsChange}
          placeholder="Contoh: kesehatan, istirahat, tidur berkualitas"
          error={!!errors.secondaryKeywords}
          errorMessage={errors.secondaryKeywords}
          aria-required="true"
        />
        <p className="text-xs text-muted-foreground font-['Patrick_Hand']">
          Pisahkan setiap kata kunci dengan koma
        </p>
      </div>
    </div>
  );
});

export default FormInput;

import { AudioButton } from "./audio-button"
import { Card } from "@/components/ui/card"
import type { LanguageCode, RhymeItem } from "@/types/content"

interface RhymeCardProps {
  rhyme: RhymeItem
  language: LanguageCode
}

export function RhymeCard({ rhyme, language }: RhymeCardProps) {
  return (
    <Card className="border-4 border-white bg-accent/75 p-6 shadow-lg shadow-slate-900/6">
      {rhyme.title ? (
        <h3 className="text-2xl font-black text-slate-950">{rhyme.title}</h3>
      ) : null}
      <p className="mt-4 text-2xl leading-relaxed font-black whitespace-pre-line text-slate-900">
        {rhyme.text}
      </p>
      <div className="mt-5">
        <AudioButton
          audio={rhyme.audio}
          text={rhyme.text}
          language={language}
          label="ছড়া শুনি"
        />
      </div>
    </Card>
  )
}

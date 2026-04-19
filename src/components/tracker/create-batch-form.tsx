import { useState } from "react"
import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { toLocalDateInputValue } from "@/lib/date"
import type { LocalizedSeed } from "@/types/domain"

type CreateBatchFormProps = {
  seeds: LocalizedSeed[]
  onCreate: (input: {
    seedTypeId: string
    title: string
    plantedOn: string
    containerCount: number
    seedsPerContainer: number
    notes: string
  }) => Promise<void>
}

export function CreateBatchForm({ seeds, onCreate }: CreateBatchFormProps) {
  const { t } = useTranslation(["tracker"])
  const [seedTypeId, setSeedTypeId] = useState("")
  const [title, setTitle] = useState("")
  const [plantedOn, setPlantedOn] = useState(toLocalDateInputValue())
  const [containerCount, setContainerCount] = useState("1")
  const [seedsPerContainer, setSeedsPerContainer] = useState("1")
  const [notes, setNotes] = useState("")
  const [isCreating, setIsCreating] = useState(false)

  const selectedSeedTypeId = seedTypeId || seeds[0]?.seedType.id || ""

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!selectedSeedTypeId) {
      return
    }

    setIsCreating(true)

    try {
      await onCreate({
        seedTypeId: selectedSeedTypeId,
        title,
        plantedOn,
        containerCount: Number(containerCount),
        seedsPerContainer: Number(seedsPerContainer),
        notes,
      })
      setTitle("")
      setContainerCount("1")
      setSeedsPerContainer("1")
      setNotes("")
      setPlantedOn(toLocalDateInputValue())
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <Card className="shell-panel">
      <CardHeader>
        <CardTitle>{t("tracker.createTitle")}</CardTitle>
        <CardDescription>{t("tracker.createBody")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-semibold">{t("tracker.fields.seedType")}</label>
            <Select value={selectedSeedTypeId} onChange={(event) => setSeedTypeId(event.target.value)}>
              {seeds.map((seed) => (
                <option key={seed.seedType.id} value={seed.seedType.id}>
                  {seed.guide.locale === "es" ? seed.seedType.name_es : seed.seedType.name_en}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold">{t("tracker.fields.title")}</label>
              <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder={t("tracker.titlePlaceholder")} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">{t("tracker.fields.plantedOn")}</label>
              <Input type="date" value={plantedOn} onChange={(event) => setPlantedOn(event.target.value)} />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold">{t("tracker.fields.containerCount")}</label>
              <Input
                type="number"
                min="1"
                value={containerCount}
                onChange={(event) => setContainerCount(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">{t("tracker.fields.seedsPerContainer")}</label>
              <Input
                type="number"
                min="1"
                value={seedsPerContainer}
                onChange={(event) => setSeedsPerContainer(event.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">{t("tracker.fields.batchNotes")}</label>
            <Textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder={t("tracker.notesPlaceholder")} />
          </div>

          <Button type="submit" className="rounded-2xl" disabled={isCreating || !selectedSeedTypeId}>
            {isCreating ? t("tracker.creating") : t("tracker.createCta")}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

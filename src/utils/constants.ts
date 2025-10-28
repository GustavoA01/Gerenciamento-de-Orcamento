import { AppTheme } from "@/themes"

export const statusOptions = ["approved", "denied", "sent", "sketch"] as const;

export type Status = typeof statusOptions[number];

export const getStatusBackgroundColor = (theme: AppTheme) => ({
  approved: theme.colors.success.light,
  denied: theme.colors.danger.light,
  sent: theme.colors.info.light,
  sketch: theme.colors.gray[300],
})

export const getStatusIconColor = (theme: AppTheme) => ({
  approved: theme.colors.success.base,
  denied: theme.colors.danger.base,
  sent: theme.colors.info.base,
  sketch: theme.colors.gray[400],
})

export const statusLabel = {
  approved: "Aprovado",
  denied: "Recusado",
  sent: "Enviado",
  sketch: "Rascunho",
}
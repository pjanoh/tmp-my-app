import { Stack, Typography } from '@mui/material'
import { NavLink } from 'react-router-dom'

export const NotFoundPage = () => {
  return (
    <Stack spacing={2}>
      <Typography variant="h5">404 — страница не найдена</Typography>

      <NavLink to="/" style={{ color: '#90caf9' }}>
        Вернуться на главную
      </NavLink>
    </Stack>
  )
}
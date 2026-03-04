import { Stack, Typography } from '@mui/material'

export const AboutPage = () => {

  return (
    <Stack spacing={2}>
      <Typography variant="h5">О проекте</Typography>

      <Typography>
        Это пример современного роутинга через <b>createBrowserRouter</b> и{' '}
        <b>RouterProvider</b>.
      </Typography>

    </Stack>
  )
}
import type React from "react"
import type { Book } from "../types"
import { Button, Stack, Typography } from "@mui/material"
import { useState } from "react"
import { BookAddDialog } from "./BookAddDialog"

type BookListProps = {
  books: Book[]
  onAddBook: (book: Book) => void
  selectedBookId: number | null
  onSelectBook: (id: number) => void
}

export const BookList: React.FC<BookListProps> = ({ books, onAddBook, selectedBookId, onSelectBook }) => {
  const [openDialog, setOpenDialog] = useState(false)

  return (
    <Stack direction="column" spacing={2}>
      <Button
        variant="outlined"
        size="small"
        onClick={() => setOpenDialog(true)}
      >
        + Добавить книгу
      </Button>

      <BookAddDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onAdd={(newBook) => {
          onAddBook({ ...newBook, id: Date.now() })
        }}
      />

      {books.map(book => (
        <Stack
          key={book.id}
          direction="row"
          spacing={1}
          onClick={() => onSelectBook(book.id)}
          sx={{
            bgcolor: book.id === selectedBookId ? "rgba(255, 255, 255, 0.25)" : "transparent",
            "&:hover": {
              bgcolor: "rgba(255, 255, 255, 0.1)",
              cursor: "pointer"
            }
          }}
        >
          <Typography variant="h6">{book.title}</Typography>
          <Typography variant="subtitle1">{book.author}</Typography>
        </Stack>
      ))}
    </Stack>
  )
}
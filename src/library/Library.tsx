import { useState } from "react"
import type { Book } from "../types"
import { Stack } from "@mui/system"
import { Box, Typography } from "@mui/material"
import { BookList } from "./BookList"

type LibraryProps = {

}

// result = a if condition else b
// result = condition ? a : b

export const Library: React.FC<LibraryProps> = ({ }) => {
  const [books, setBooks] = useState<Book[]>([])
  const [selectedBookId, setSelectedBookId] = useState<number | null>(null)

  return (
    <Stack direction="row" spacing={2} width="80vw">
      <Box width="50%">
        <BookList
          books={books}
          onAddBook={(newBook) => setBooks([...books, newBook])}
          selectedBookId={selectedBookId}
          onSelectBook={(id) => setSelectedBookId(id)}
        />
      </Box>

      <Box width="50%">
        {selectedBookId !== null ? (
          <Stack direction="column" spacing={2}>
            <Typography variant="h4">
              {books.find(book => book.id === selectedBookId)?.title}
            </Typography>
            <Typography variant="h6">
              {books.find(book => book.id === selectedBookId)?.author}
            </Typography>
            <Typography variant="body1">
              {books.find(book => book.id === selectedBookId)?.description}
            </Typography>
          </Stack>
        ) : (
          <Typography variant="h6">Выберите книгу</Typography>
        )}
      </Box>

    </Stack>
  )
}
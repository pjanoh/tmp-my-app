import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Stack,
} from '@mui/material';
import type { Book } from '../types';

interface BookAddDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (book: Omit<Book, 'id'>) => void;
}

export const BookAddDialog: React.FC<BookAddDialogProps> = ({
    open,
    onClose,
    onAdd
}) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [favourite, setFavourite] = useState(false);

  const handleSubmit = () => {
    if (!title.trim() || !author.trim()) {
      return;
    }

    onAdd({
      title: title.trim(),
      author: author.trim(),
      description: description.trim(),
      favourite, // favourite: favourite
    });

    handleClose();
  };

  const handleClose = () => {
    setTitle('');
    setAuthor('');
    setDescription('');
    setFavourite(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Добавить книгу</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Название"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            required
            autoFocus
          />
          <TextField
            label="Автор"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            fullWidth
            required
          />
          <TextField
            label="Описание"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={4}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={favourite}
                onChange={(e) => setFavourite(e.target.checked)}
              />
            }
            label="Избранное"
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Отмена</Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!title.trim() || !author.trim()}
        >
          Добавить
        </Button>
      </DialogActions>
    </Dialog>
  );
};

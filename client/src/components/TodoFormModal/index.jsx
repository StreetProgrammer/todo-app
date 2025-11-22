import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Icon,
  IconButton,
  Modal,
  TextField,
  Typography,
  CircularProgress,
  Stack,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { addTodo, updateTodo } from "../../api/todos";

const validationSchema = yup.object({
  title: yup
    .string("Enter the todo title")
    .min(3, "Title should be at least 3 characters long")
    .max(50, "Title cannot exceed 50 characters")
    .required("Title is required"),
  description: yup
    .string("Enter a description")
    .max(500, "Description cannot exceed 500 characters"),
});

const StyleCard = styled(Card)(({ theme }) => ({
  width: 480,
  color: theme.palette.common.black,
  outline: 0,
  borderRadius: 12,
  overflow: "hidden",
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",

  // Ensure header and actions are not scrollable
  "& > .MuiCardHeader-root": {
    flexShrink: 0,
  },
  "& > .MuiCardActions-root": {
    flexShrink: 0,
    borderTop: `1px solid ${theme.palette.divider}`, // Visual separation
    padding: theme.spacing(2),
  },

  "& > .MuiCardContent-root": {
    // Allows content to scroll
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: theme.spacing(3), // Increased gap for better form spacing
    padding: theme.spacing(3),
  },
}));

const TodoFormModal = ({ open, setOpen, todo, fetchTodos, setMessage }) => {
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      title: todo?.title ?? "",
      description: todo?.description ?? "",
    },
    validationSchema: validationSchema,

    onSubmit: (values) => {
      setLoading(true);

      const payload = {
        ...(todo ? todo : {}),
        title: values.title,
        description: values.description,
      };

      const action = todo ? updateTodo : addTodo;

      action(payload)
        .then(() => {
          fetchTodos();
          setMessage({
            text: `todo ${todo ? "updated" : "added"} successfully`,
            isOpen: true,
            type: "success",
          });
          setOpen(false);
        })
        .catch((error) => {
          setMessage({
            text: "something went wrong",
            isOpen: true,
            type: "error",
          });
        })
        .finally(() => setLoading(false));
    },

    enableReinitialize: false,
  });

  useEffect(() => {
    if (open) {
      formik.resetForm({
        values: {
          title: todo?.title ?? "",
          description: todo?.description ?? "",
        },
      });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todo, open]);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <StyleCard id="todo-form-modal">
        <CardHeader
          action={
            <IconButton
              onClick={handleClose}
              className="ticket-modal-close"
              disabled={loading}
            >
              <Icon>close</Icon>
            </IconButton>
          }
          title={
            <Typography variant="h6" component="h2">
              {`${todo ? "Edit: " + todo?.title : "Add New Todo"}`}
            </Typography>
          }
        />

        <form onSubmit={formik.handleSubmit}>
          <CardContent>
            <Stack gap={2}>
              <TextField
                fullWidth
                variant="outlined"
                size="small"
                label={"Title"}
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                required
                error={formik.touched.title && Boolean(formik.errors.title)}
                helperText={formik.touched.title && formik.errors.title}
              />

              <TextField
                fullWidth
                multiline
                rows={4}
                variant="outlined"
                size="small"
                label={"Description"}
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.description &&
                  Boolean(formik.errors.description)
                }
                helperText={
                  formik.touched.description && formik.errors.description
                }
              />
            </Stack>
          </CardContent>

          <CardActions>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disableElevation
              disabled={loading || !formik.isValid}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : todo ? (
                "Save Changes"
              ) : (
                "Create Todo"
              )}
            </Button>
          </CardActions>
        </form>
      </StyleCard>
    </Modal>
  );
};

export default TodoFormModal;

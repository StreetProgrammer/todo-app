import { useState, useEffect } from "react";
import {
  Typography,
  IconButton,
  Stack,
  Card,
  CardContent,
  CardHeader,
  Icon,
  FormControlLabel,
  Checkbox,
  Tooltip,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import moment from "moment";
import { truncateText } from "../../utils/helpers";
import { updateStatus } from "../../api/todos";

const StyleToDoCard = styled(Card)(({ theme, $isCompleted }) => ({
  maxHeight: 280,
  flex: "0 1 25%",
  color: theme.palette.common.black,
  outline: 0,
  borderRadius: 12,
  transition: "box-shadow 0.3s, transform 0.3s, background-color 0.3s",

  backgroundColor: $isCompleted
    ? theme.palette.success.light + "1A"
    : theme.palette.background.paper,

  "&:hover": {
    boxShadow: theme.shadows[8],
    transform: "translateY(-2px)",
  },

  "& > .MuiCardContent-root": {
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: theme.spacing(2),
    paddingBlock: theme.spacing(1),
  },

  "& > .MuiCardActions-root": {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "stretch",
    paddingInline: theme.spacing(2),

    "& .MuiOutlinedInput-multiline.MuiOutlinedInput-marginDense": {
      paddingBlock: theme.spacing(1),
    },
  },
}));

const Todo = ({ todo, handleClick, setMessage }) => {
  const [completed, setCompleted] = useState(todo?.done || false);

  const handleChangeStatus = (e) => {
    updateStatus(todo)
      .then((data) => {
        setMessage({
          text: `todo status updated successfully`,
          isOpen: true,
          type: "success",
        });
        setCompleted(data.done);
      })
      .catch(() => {
        setMessage({
          text: "something went wrong",
          isOpen: true,
          type: "error",
        });
      })
      .finally();
  };

  return (
    <>
      <StyleToDoCard id={`todo_${todo?.id}`} $isCompleted={completed}>
        <CardHeader
          action={
            <IconButton onClick={(e) => handleClick(e, todo)}>
              <Icon>menu</Icon>
            </IconButton>
          }
          title={`${todo ? "edit " + todo?.title : "Add Todo"}`}
        />
        <CardContent>
          <FormControlLabel
            control={
              <Checkbox
                checked={completed}
                onChange={(e) => handleChangeStatus(e)}
              />
            }
            label="Completed"
          />

          <Stack
            direction={"row"}
            justifyContent={"space-between"}
            alignItems={"center"}
          >
            <Stack>
              <Typography variant="overline" display="block" gutterBottom>
                created at
              </Typography>
              <Typography>{moment(todo?.createdAt).format("ll")}</Typography>
            </Stack>

            <Stack>
              <Typography variant="overline" display="block" gutterBottom>
                last update at
              </Typography>
              <Typography> {moment(todo?.updatedAt).format("ll")}</Typography>
            </Stack>
          </Stack>

          <Stack>
            <Typography variant="overline" display="block" gutterBottom>
              description
            </Typography>
            <Tooltip title={todo?.description} placement="top">
              <Typography>{truncateText(todo?.description, 25)}</Typography>
            </Tooltip>
          </Stack>
        </CardContent>
      </StyleToDoCard>
    </>
  );
};

export default Todo;

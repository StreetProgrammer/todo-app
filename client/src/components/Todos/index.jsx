import { useState, useEffect, useMemo } from "react";
import { getTodos, deleteTodo } from "../../api/todos";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  InputBase,
  Menu,
  MenuItem,
  Stack,
  Button,
  Grid,
  Snackbar,
  Alert,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import TodoFormModal from "../TodoFormModal/index";
import ToDo from "../ToDo/index";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    [theme.breakpoints.up("sm")]: {
      width: "12ch",
      "&:focus": {
        width: "20ch",
      },
    },
  },
}));

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isTodoFormModalOpen, setIsTodoFormModalOpen] = useState(false);
  const [currentTodo, setCurrentTodo] = useState(null);
  const [filterText, setFilterText] = useState("");
  const [message, setMessage] = useState(null);

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (e, todo) => {
    setCurrentTodo(todo);
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const response = await getTodos();

      if (response && Array.isArray(response)) {
        setTodos(response);
      } else {
        setMessage({
          text: "something went wrong",
          isOpen: true,
          type: "error",
        });
        setTodos([]);
      }
    } catch (err) {
      setMessage({
        text: "Failed to load todos. Ensure your Node.js backend is running and the API endpoint is correct.",
        isOpen: true,
        type: "error",
      });

      setTodos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = () => {
    setCurrentTodo(null);
    setIsTodoFormModalOpen(true);
  };

  const onClickEdit = () => {
    setAnchorEl(null);
    setIsTodoFormModalOpen(true);
  };

  const handleDelete = () => {
    setAnchorEl(null);
    deleteTodo(currentTodo)
      .then((data) => {
        setMessage({
          text: "todo deleted successfully",
          isOpen: true,
          type: "success",
        });
        fetchTodos();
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

  const handleCloseMessage = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setMessage(null);
  };

  const filteredTodos = useMemo(() => {
    if (!filterText) {
      return todos;
    }

    return todos.filter((todo) =>
      todo.title.toLowerCase().includes(filterText.toLowerCase())
    );
  }, [todos, filterText]);

  return (
    <>
      <Box
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
        }}
      >
        <Box sx={{ flexGrow: 1 }}>
          <AppBar position="static">
            <Toolbar>
              <Typography
                variant="h6"
                noWrap
                component="div"
                sx={{ flexGrow: 1, display: { xs: "none", sm: "block" } }}
              >
                ToDos
              </Typography>
              <Stack direction={"row"} gap={1}>
                <Search>
                  <SearchIconWrapper>
                    <SearchIcon />
                  </SearchIconWrapper>
                  <StyledInputBase
                    placeholder="Search…"
                    onChange={(e) => setFilterText(e.target.value)}
                    value={filterText}
                  />
                </Search>
                <Button variant="contained" onClick={addTodo}>
                  Add Todo
                </Button>
              </Stack>
            </Toolbar>
          </AppBar>
        </Box>
        <Box style={{ height: "100%" }}>
          {loading ? (
            <Stack
              justifyContent={"center"}
              alignItems={"center"}
              style={{ height: "100%" }}
            >
              <img src="assets/icons/Hourglass.gif" alt="Loading Animation" />
            </Stack>
          ) : (
            <>
              {filteredTodos.length > 0 ? (
                <Stack gap={2} padding={2}>
                  <Grid container spacing={2}>
                    {filteredTodos.map((todo) => (
                      <Grid item xs={4}>
                        <ToDo
                          todo={todo}
                          onClickEdit={onClickEdit}
                          handleClick={handleClick}
                          setMessage={setMessage}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </Stack>
              ) : (
                <Stack
                  justifyContent={"center"}
                  alignItems={"center"}
                  style={{ height: "100%" }}
                >
                  <img src="assets/icons/Tasks.svg" alt="Loading Animation" />
                  <Typography>No Todos Till Now</Typography>
                </Stack>
              )}
            </>
          )}
        </Box>
      </Box>
      <TodoFormModal
        open={isTodoFormModalOpen}
        setOpen={setIsTodoFormModalOpen}
        todo={currentTodo}
        handleClick={handleClick}
        fetchTodos={fetchTodos}
        setMessage={setMessage}
      />
      <Menu
        id="actions-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem onClick={onClickEdit}>Edit</MenuItem>
        <MenuItem onClick={handleDelete}>Delete</MenuItem>
      </Menu>

      <Snackbar
        open={message?.isOpen ?? false}
        autoHideDuration={6000}
        onClose={handleCloseMessage}
      >
        <Alert
          onClose={handleCloseMessage}
          severity={message?.type}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {message?.text}
        </Alert>
      </Snackbar>
    </>
  );
};

export default Todos;

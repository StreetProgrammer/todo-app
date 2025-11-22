import Todos from './components/Todos';
import {
  Box,
} from "@mui/material";

const App = () => {

    return (
      <Box style={{ width: "100%", height: "100%" }}>
        <Todos />
      </Box>
    );
};

export default App;

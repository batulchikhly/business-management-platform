import { Paper, Typography, TextField, Button, Stack } from "@mui/material";

import AuthLayout from "../../components/layouts/AuthLayout";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { loginSuccess } from "../../store/authSlice";

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    dispatch(
      loginSuccess({
        user: {
          id: 1,
          name: "Batul",
          email: "test@gmail.com",
        },
        token: "dummy-token",
      }),
    );

    navigate("/dashboard");
  };
  return (
    <AuthLayout>
      <Paper
        elevation={3}
        sx={{
          width: 400,
          padding: 4,
        }}
      >
        <Typography variant="h4" textAlign="center" mb={3}>
          Login
        </Typography>

        <Stack spacing={2}>
          <TextField label="Email" fullWidth />

          <TextField label="Password" type="password" fullWidth />

          <Button variant="contained" onClick={handleLogin}>
            Login
          </Button>
        </Stack>
      </Paper>
    </AuthLayout>
  );
}

export default LoginPage;

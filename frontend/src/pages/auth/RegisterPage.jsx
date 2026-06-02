import { Paper, Typography, TextField, Button, Stack } from "@mui/material";

import AuthLayout from "../../components/layouts/AuthLayout";

function RegisterPage() {
  return (
    <AuthLayout>
      <Paper
        elevation={3}
        sx={{
          width: 450,
          padding: 4,
        }}
      >
        <Typography variant="h4" textAlign="center" mb={3}>
          Register
        </Typography>

        <Stack spacing={2}>
          <TextField label="Full Name" fullWidth />

          <TextField label="Email" fullWidth />

          <TextField label="Password" type="password" fullWidth />

          <TextField label="Confirm Password" type="password" fullWidth />

          <Button variant="contained" size="large">
            Register
          </Button>
        </Stack>
      </Paper>
    </AuthLayout>
  );
}

export default RegisterPage;

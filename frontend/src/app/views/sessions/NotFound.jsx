import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";


const NotFoundRoot = styled("div")({
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: "100vh !important",
  "& .content": {
    maxWidth: 320,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  }
});

export default function NotFound() {

  return (
    <NotFoundRoot>
      <div className="content">
        <Button color="primary" variant="contained" onClick={() => window.location.href="/session/signin"}>
          Login Please
        </Button>
      </div>
    </NotFoundRoot>
  );
}

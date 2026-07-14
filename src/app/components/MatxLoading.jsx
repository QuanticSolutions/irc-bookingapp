import Box from "@mui/material/Box";
import styled from "@mui/material/styles/styled";
import loader from "../../../public/assets/images/Loader.gif";

const StyledLoading = styled("div")({
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#222A45",
  "& img": { width: "auto", height: "25px" },
  "& .circleProgress": {
    left: -7,
    right: 0,
    position: "absolute",
    top: "calc(50% - 25px)"
  }
});

export default function Loading() {
  return (
    <StyledLoading>
      <Box position="relative">
        <img src={loader} alt="Logo" style={{ width: "150px", height: "150px" }} />
      </Box>
    </StyledLoading>
  );
}

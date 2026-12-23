import Box from "@mui/material/Box";
import styled from "@mui/material/styles/styled";
import logo from "../../../public/assets/images/Logo.png";
import { Span } from "./Typography";
import useSettings from "app/hooks/useSettings";

const BrandRoot = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px 18px 20px 29px",
  width: "100%"
}));

const StyledSpan = styled(Span)(({ mode }) => ({
  fontSize: 12,
  width:"100%",
  display: mode === "compact" ? "none" : "block"
}));

export default function Brand({ children }) {
  const { settings } = useSettings();
  const leftSidebar = settings.layout1Settings.leftSidebar;
  const { mode } = leftSidebar;

  return (
    <BrandRoot>
      <Box display="flex" alignItems="center">
        <StyledSpan mode={mode} className="sidenavHoverShow">
          <img style={{ width: "160px", margin: "0", padding: "0" }} src={logo}></img>
        </StyledSpan>
      </Box>
    </BrandRoot>
  );
}

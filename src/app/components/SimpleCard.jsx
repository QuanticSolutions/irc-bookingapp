import Card from "@mui/material/Card";
import styled from "@mui/material/styles/styled";

// STYLED COMPONENTS
const CardRoot = styled(Card)({
  padding: "20px 24px",
  width: "100%",
  ".subtitle": { marginBottom: "1rem" }
});

const CardTitle = styled("div")(({ subtitle }) => ({
  fontSize: "1rem",
  fontWeight: "500",
  textTransform: "capitalize",
  marginBottom: !subtitle && "16px"
}));

export default function SimpleCard({ children, title, subtitle }) {
  return (
    <CardRoot elevation={6}>
      <CardTitle subtitle={subtitle}>{title}</CardTitle>
      {subtitle && <div className="subtitle">{subtitle}</div>}
      {children}
    </CardRoot>
  );
}

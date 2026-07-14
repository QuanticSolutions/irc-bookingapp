import { useEffect, useRef, useCallback } from "react";
import { useLocation } from "react-router-dom";
import clsx from "clsx";
import Icon from "@mui/material/Icon";
import Box from "@mui/material/Box";
import styled from "@mui/material/styles/styled";
import ButtonBase from "@mui/material/ButtonBase";
import ChevronRight from "@mui/icons-material/ChevronRight";

const NavExpandRoot = styled("div")(({ theme }) => ({
  "& .expandIcon": {
    transition: "transform 0.3s cubic-bezier(0, 0, 0.2, 1)",
    transform: "rotate(90deg)"
  },
  "& .collapseIcon": {
    transition: "transform 0.3s cubic-bezier(0, 0, 0.2, 1)",
    transform: "rotate(0deg)"
  },
  "& .expansion-panel": {
    overflow: "hidden",
    transition: "max-height 0.3s cubic-bezier(0, 0, 0.2, 1)"
  },
  "&.compactNavItem": {
    width: 44,
    overflow: "hidden",
    "& .itemText": { display: "none" },
    "& .itemIcon": { display: "none" }
  }
}));

const BaseButton = styled(ButtonBase)(({ theme }) => ({
  height: 44,
  width: "100%",
  paddingRight: "16px",
  marginBottom: "8px",
  display: "flex",
  justifyContent: "space-between",
  color: theme.palette.text.primary,
  "&:hover": { background: "rgba(255,255,255,0.08)" },
  "& .icon": {
    width: 36,
    paddingLeft: 16,
    paddingRight: 16,
    fontSize: 18
  }
}));

const BulletIcon = styled("div")(({ theme }) => ({
  width: 4,
  height: 4,
  borderRadius: "300px",
  background: theme.palette.text.primary,
  marginLeft: 20,
  marginRight: 8
}));

const ItemText = styled("span")({
  fontSize: "0.875rem",
  paddingLeft: "0.8rem"
});

const BadgeValue = styled("div")({
  padding: "1px 6px",
  borderRadius: "300px"
});

export default function MatxVerticalNavExpansionPanel({
  item,
  children,
  mode,
  activePanel,
  setActivePanel
}) {
  const elementRef = useRef(null);
  const componentHeight = useRef(0);
  const { pathname } = useLocation();
  const { name, icon, iconText, badge } = item;

  const isOpen = activePanel === item.name;

  const calculateHeight = useCallback((node) => {
    if (!node) return;
    if (node.name !== "child") {
      Array.from(node.children).forEach((child) => calculateHeight(child));
      componentHeight.current += 44;
    } else {
      componentHeight.current += node.scrollHeight;
    }
  }, []);

  const handleClick = () => {
    if (isOpen) {
      setActivePanel(null);
    } else {
      componentHeight.current = 0;
      calculateHeight(elementRef.current);
      setActivePanel(item.name);
    }
  };

  // Auto-open if child URL is active
  useEffect(() => {
    if (!elementRef.current) return;
    for (let child of elementRef.current.children) {
      if (child.getAttribute("href") === pathname) {
        setActivePanel(item.name);
      }
    }
  }, [pathname]);

  return (
    <NavExpandRoot>
      <BaseButton
        className={clsx({
          "has-submenu": true,
          compactNavItem: mode === "compact",
          open: isOpen
        })}
        onClick={handleClick}
      >
        <Box display="flex" alignItems="center">
          {icon && <Icon className="icon">{icon}</Icon>}
          {iconText && <BulletIcon />}
          <ItemText className="sidenavHoverShow">{name}</ItemText>
        </Box>

        {badge && <BadgeValue className="sidenavHoverShow itemIcon">{badge.value}</BadgeValue>}

        <div className={isOpen ? "expandIcon" : "collapseIcon"}>
          <ChevronRight fontSize="small" />
        </div>
      </BaseButton>

      <div
        ref={elementRef}
        className="expansion-panel submenu"
        style={
          isOpen
            ? { maxHeight: componentHeight.current + "px" }
            : { maxHeight: "0px" }
        }
      >
        {children}
      </div>
    </NavExpandRoot>
  );
}

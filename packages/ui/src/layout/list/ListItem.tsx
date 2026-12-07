import type React from "react";

import { StudioButton } from "../../actions/studio-button";
import { listItemClassName, listItemStyles } from "./styles";
import type { ListItemProps } from "./types";

export const ListItem: React.FC<ListItemProps> = ({
  children,
  onClick,
  className = "",
  ...props
}) => {
  return (
    <li className={listItemClassName(className, onClick)} {...props}>
      {onClick ? (
        <StudioButton
          className={listItemStyles.element1}
          onClick={onClick}
          type="button"
          variant="unstyled"
        >
          {children}
        </StudioButton>
      ) : (
        children
      )}
    </li>
  );
};

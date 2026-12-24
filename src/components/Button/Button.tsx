import { PropsWithChildren } from "react";
import cn from "classnames";
import { ButtonProps } from "./types";

import styles from "./Button.module.scss";

const Button = ({
    variant = "primary",
    size = "medium",
    loading = false,
    fullWidth = false,
    disabled,
    icon,
    className = "",
    children,
    ...buttonProps
}: PropsWithChildren<ButtonProps>) => {
    return (
        <button
            className={cn(
                styles.btn,
                styles[variant],
                styles[size],
                fullWidth ? styles.fullWidth : undefined,
                loading ? styles.loading : undefined,
                icon && icon.alignment === "right" ? styles.iconRight : undefined,
                className,
            )}
            disabled={disabled || loading}
            {...buttonProps}
        >
            {icon && <span className={styles.icon}>{icon.src}</span>}
            <span>{children}</span>
            {loading && <span className={styles.spinner} />}
        </button>
    );
};

export default Button;

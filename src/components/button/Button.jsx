import React from "react";
import PropTypes from "prop-types";
import classes from "./styles.module.scss";

const Button = ({
  type = "button",
  variant = "primary",
  size = "md",
  button_text,
  padding,
  width,
  height,
  borderRadius,
  border,
  leftIcon,
  rightIcon,
  disabled = false,
  isLoading = false,
  loader_text = "Loading...",
  onClick,
  second_ClassName,
  backgroundColor,
  color,
  ...props
}) => {

  return (
    <button
      type={type}
      className={`${classes.button} ${classes[variant]} ${classes[size]} ${second_ClassName}`}
      style={{ width, padding, height, borderRadius, border, backgroundColor, color }}
      disabled={disabled || isLoading}
      onClick={onClick}
      {...props}
    >
      {isLoading ? (
        <span className={classes.loadingWrapper}>
          <span className={classes.loader}></span>
          <span className={classes.loaderText}>{loader_text}</span>
        </span>
      ) : (
        <>
          {leftIcon && <span className={classes.icon}>{leftIcon}</span>}
          <span>{button_text}</span>
          {rightIcon && <span className={classes.icon}>{rightIcon}</span>}
        </>
      )}
    </button>
  );
};

Button.propTypes = {
  type: PropTypes.string,
  variant: PropTypes.string,
  size: PropTypes.oneOf(["xs", "sm", "md", "lg", "xl"]),
  button_text: PropTypes.string.isRequired,
  padding: PropTypes.string,
  width: PropTypes.string,
  height: PropTypes.string,
  borderRadius: PropTypes.string,
  border: PropTypes.string,
  leftIcon: PropTypes.node,
  rightIcon: PropTypes.node,
  disabled: PropTypes.bool,
  isLoading: PropTypes.bool,
  loader_text: PropTypes.string,
  onClick: PropTypes.func,
  backgroundColor: PropTypes.string,
  color: PropTypes.string,
  second_ClassName: PropTypes.string,
};

export default Button;

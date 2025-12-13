import classes from './styles.module.scss'
import PropTypes from 'prop-types';


const Input = ({
  type = "text",
  label,
  placeholder,
  second_class,
  value,
  name,
  required,
  star,
  onChange,
  min,
  max,
  disabled,
}) => {
  return (
    <div
      className={`${classes.input_style} ${second_class}`}

    >

      <label htmlFor={label}> {label} <span>{star}</span></label>

      <input
        type={type}
        id={label}
        placeholder={placeholder}
        value={value}
        name={name}
        min={min}
        max={max}
        disabled={disabled}
        required={required || star}
        onChange={onChange}
      />
    </div>
  )
}

// defined props types 
Input.propTypes = {
  type: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  placeholder: PropTypes.string,
  second_class: PropTypes.string,
  name: PropTypes.string,
  value: PropTypes.string,
  required: PropTypes.bool,
  star: PropTypes.node,
  onChange: PropTypes.func,
  min: PropTypes.string || null,
  max: PropTypes.string || null
}

export default Input

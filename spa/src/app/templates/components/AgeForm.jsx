import React, {useRef, useState} from 'react';
import "./AgeForm.css";
import PropTypes from 'prop-types';
 
function AgeForm({ title }) {
  const [age, setAge] = React.useState(null);
  const [savedAge, setSavedAge] = useState(sessionStorage.getItem('mgnlAge'));
  const [errorMessages, setErrorMessages] = useState({isValid: false, isDirty: false});
  const input = useRef(null);
 
  function handleInput(event) {
    const {value} = event.target;
    const num = parseInt(value);
    if (isNaN(num) || num < 1 || num > 130) {
      setErrorMessages({isValid: false, isDirty: true});
    } else {
      setErrorMessages({isValid: true, isDirty: true})
      setAge(num);
    }
  }
 
  function saveAge(event) {
    event.preventDefault();
    if (!errorMessages.isValid) {
      return;
    }
    setSavedAge(age);
    sessionStorage.setItem('mgnlAge', age);
    const headerVal = age < 18 ? 'child' : age < 55 ? 'adult' : 'senior';
    sessionStorage.setItem('mgnlAgeHeader', headerVal);
    input.current.value = '';
    setTimeout(() => window.location.reload(), 200);
  }
 
  function resetAge() {
    setSavedAge(null);
    sessionStorage.setItem('mgnlAge', null);
    sessionStorage.setItem('mgnlAgeHeader', null);
    setAge(null);
    input.current.value = '';
    setTimeout(() => window.location.reload(), 200);
  }
 
  function getDisplayedText() {
    if (savedAge) {
      return (<h2>Your age is <strong>{savedAge}</strong>. </h2>)
    } else {
      return (<h2>You&apos;ve not entered your age. </h2>)
    }
  }
 
  function displayError() {
    if (!errorMessages.isValid && errorMessages.isDirty) {
      return (<span>Please enter a valid age</span>);
    }
    return (<></>)
  }
 
  return (
    <form className="basic-form" onSubmit={saveAge}>
      <div className="age-form">
        <h1 className="age-form-title">{title}</h1>
        <div className="age-form-row">
          <label>Enter your age:</label>
          <input className="age-form-input" type="text" ref={input} onKeyUp={handleInput}></input>
        </div>
        <div className="age-form-submit">
          <button className="age-form-button-reset" type="button" onClick={resetAge}>Reset</button>
          <button className="age-form-button-submit" type="submit">Check</button>
        </div>
        {displayError()}
        {getDisplayedText()}
      </div>
 
    </form>
  );
}
 
AgeForm.propTypes = {
  title: PropTypes.string,
};
 
export default AgeForm;
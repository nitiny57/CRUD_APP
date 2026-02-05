import { useState } from "react";
import axios from "axios";

function MyForm() {
    const [formData, setFormData] = useState({
        fname: '',
        lname: '',
        email: '',
        country: '',
        phone: '',
        about: ''
    })

    const onSubmit = (e) => {
        e.preventDefault()
        axios.post('http://localhost:3001/users', formData)
            .then((response) => {
                console.log('User created:', response.data);
            })
            .catch((error) => {
                console.error('Error creating user:', error);
            });
    };


    const isFormValid = () => {
        if (formData.fname && formData.lname && formData.email) {
            return false;
        }
        return true;
    }

    const updateFormData = (event, key) => {
        setFormData({
            ...formData,
            [key]: event.target.value
        })
    }

    return (
        <form onSubmit={onSubmit}>
            <label>
                First Name:
                <input onChange={(e) => updateFormData(e, "fname")} type="text" name="firstName" required />
            </label>
            <br />
            <label>
                Last Name:
                <input onChange={(e) => updateFormData(e, "lname")} type="text" name="lastName" required />
            </label>
            <br />
            <label>
                Email:
                <input onChange={(e) => updateFormData(e, "email")} type="email" name="email" required />
            </label>
            <br />
            <label>
                Country:
                <input onChange={(e) => updateFormData(e, "country")} type="text" name="country" />
            </label>
            <br />
            <label>
                Phone:
                <input onChange={(e) => updateFormData(e, "phone")} type="tel" name="phone" />
            </label>
            <br />
            <label>
                About:
                <textarea onChange={(e) => updateFormData(e, "about")} name="about"></textarea>
            </label>
            <br />
            <button disabled={isFormValid()} type="submit">Submit</button>
        </form>
    );
}

export default MyForm;

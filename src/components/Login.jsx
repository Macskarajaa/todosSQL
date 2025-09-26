import React, { useState } from 'react'
import { Button, Form, FormGroup, Input, Label } from 'reactstrap'

export const Login = ({Setisloggedin}) => {
    const [username, setUsername] = useState("")
    const [pw, setPw] = useState("")

    const handleSubmit = (e) =>{
        e.preventDefault()
        console.log(username, pw);
        import.meta.env.VITE_USERNAME==username && import.meta.env.VITE_PW== pw ? Setisloggedin(true) : Setisloggedin(false)
    }

    return (
        

        <Form className="shadow p-3 rounded">
            <h3>My Todos</h3>
            <FormGroup>
                <Input
                    placeholder="username" type="text" value={username}
                    onChange={(e)=>setUsername(e.target.value)}
                />
            </FormGroup>
            {' '}
            <FormGroup>
                <Input
                    placeholder="Password" type="password" value={pw}
                    onChange={(e)=>setPw(e.target.value)}
                />
            </FormGroup>
            {' '}
            <Button onClick={handleSubmit} color='primary'>
                Bejeentkezés
            </Button>
        </Form>
    )
}


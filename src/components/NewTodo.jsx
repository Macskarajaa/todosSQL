import { useState } from "react";
import { Button, Form, FormGroup, Input, Label } from "reactstrap";

export const NewTodo = ({ handleAdd }) => {
  const [task, settask] = useState("");

  const handleSubmit = () => {
    //adatbázis művelet
    handleAdd(task);
    settask("")
  }
  console.log("NewTodo renderelődik");

  return (
    <div style={{maxWidth:"600px",margin:"0 auto"/*, background:"red"*/}}>
      {/*<input value={task} onChange={(event) => settask(event.target.value)} />*/}
      <Form style={{display:"flex",gap:"5px"}}>
        <FormGroup style={{flex:1}}>
          <Input 
            placeholder="new item"
            type="text"
            value={task} onChange={(event) => settask(event.target.value)} 
           />
        </FormGroup>
        <FormGroup>
            <Button onClick={handleSubmit} disabled={!task}>
                Add
            </Button>
        </FormGroup>
        
      </Form>
      
    </div>
  );
};
 
import { Link } from "react-router-dom";
import Plan from "../components/plan/Plan";
import Pick from "../components/pick/Pick";
import Yourcoffe from "../components/yourcoffe/Yourcoffe";

function Create() {
  return (
   <div>
    <Plan/>
    <Pick/>
    <Yourcoffe/>
   </div>
  );
}

export default Create;

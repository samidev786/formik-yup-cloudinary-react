import { useState } from "react"
import {Stepper,Step,StepLabel} from "@mui/material"
import { Formik,Form,Field } from "formik";
import * as yup from 'yup'
import yupPassword from 'yup-password'

export const FormComp = () => {
    let steps = ['basic info','contact info', 'image info']
    let [activeStep,setActiveStep] = useState(0);
    let initialValues = {
        //basic info
        name:"",
        email:"",
        
        //contact info
        contact:"",
        address:"",
        password:"",

        //image
        image:""
    } 
    yupPassword(yup)
    
    let validationSchema = [
        yup.object({
        name:yup.string().required(),
        email:yup.string().email().required("must fill email"),
        }),
        yup.object({
        contact:yup.string().required(),
        address:yup.string().required(),
        password:yup.string().minLowercase(1)
        .minUppercase().min(6),
        }),
        yup.object({
        image:yup.string().required(),
        }),

    ]

    const UploadToCloudinary = async(imageFile,setFieldValue) => {
let data = new FormData();
data.append('file', imageFile);
data.append('upload_preset', 'project-3');

let config = {
  method: 'post',
  maxBodyLength: Infinity,
  url: 'https://api.cloudinary.com/v1_1/dzvyaksk9/image/upload?upload_preset&file',
};

axios.request(config)
.then((response) => {
  setFieldValue("image",response.data.secure_url)
})
.catch((error) => {
  console.log(error);
});
    }

    const Next = () => {
        setActiveStep(prev => prev+1)
    }
    const Previous = () => {
        setActiveStep(prev => prev-1)
    }
    const validate = async(validateForm) => {
    console.log("info")
    }

    return(
        <>
       <Stepper alternativeLabel activeStep={activeStep}>
       {
        steps.map((v,i)=>(
            <Step key={i}>
                <StepLabel>{v}</StepLabel>
            </Step>
        ))
       }
       </Stepper>
        


        <Formik initialValues={initialValues} validationSchema={validationSchema[activeStep]}>
            {
                ({validateField,setFieldValue,values,validateForm})=>(
                    <Form>
                        {
                            activeStep == 0?
                            (<>
                                <Field placeholder='name' name='name'/>
                                <Field placeholder='email' name='email'/>
                                <button type="submit" onClick={async()=>{
                                    await validate();
                                    Next()
                                    
                                    }}>Next</button>
                                </>
                            ):
                            activeStep == 1?
                            (<>
                                <Field placeholder='contact' name='contact'/>
                                <Field placeholder='address' name='address'/>
                                <Field placeholder='password' name='password'/>
                                <button onClick={Previous}>Previous</button>
                                <button type="submit" onClick={Next}>Next</button>
                                </>
                            ):
                            activeStep == 2?
                            (<>
                            <input type="file" onChange={(e)=>UploadToCloudinary(e.target.files[0],setFieldValue)}/>
                            <button onClick={Previous}>Previous</button>
                            <button type="submit" onClick={Next}>Submit</button>
                                </>
                            ):
                            activeStep == 3?
                            (<>
                              <h1>Form submitted</h1>
                                </>
                            ):null
                        }
                    </Form>
                )
            }
        </Formik>
        </>
    )
}







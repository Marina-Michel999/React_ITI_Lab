import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as yup from "yup"

export default function SignUp() {
   const phoneRegex = /^(\+2)?01[0125][0-9]{8}$/;
  const passRegex =/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/;
    const navigate = useNavigate();
     function handleSignUp(values) {
      console.log(values);
      setTimeout(() => {
        navigate("/login")
      }, 2000);
     }

  const validationSchema = yup.object({
    name:yup.string().required("*Name is requird"),
    email:yup.string().required("*Email is requird").email("Email is invalid"),
    phone:yup.string().required("*Phone is requird").matches(phoneRegex ,"we accept egyption numbers only"),
    password:yup.string().required("*Password is requird").matches(passRegex , "Write minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"),
    rePassword:yup.string().required("*Confirm password is requird").oneOf([yup.ref("password")] , "password should be the same"),

  })
  const formik = useFormik({
    initialValues:{
    name: "",
    email:"",
    phone:"",
    password:"",
    rePassword:"",
    },
    validationSchema,
    onSubmit: handleSignUp,
  }
   
  );

  return (
    <>
    <main className=''>
      <div className="container mx-auto  py-28 px-4">
        <div className='p-10' >
          <div className="title text-center">
            <h3 className='text-4xl font-semibold pb-2'>create your account</h3>
          </div>
          <form action="" className='space-y-3' onSubmit={formik.handleSubmit}>
            <div className='name flex flex-col gap-1'>
              <label htmlFor='name'>Name</label>
              <input 
                className='form-control' 
                id='name' 
                placeholder='Enter your name' 
                type='text'
                name='name'
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                
                />
                {formik.touched.name && formik.errors.name && <p className='text-red-600'>{formik.errors.name}</p>}
            </div>
            <div className='email flex flex-col gap-1'>
              <label htmlFor='email'>Email</label>
              <input 
                className='form-control' 
                id='email' 
                placeholder='Enter your email' 
                type='email'
                name='email'
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                />
                {formik.touched.email && formik.errors.email && <p className='text-red-600'>{formik.errors.email}</p>}
            </div>
            <div className='phone flex flex-col gap-1'>
              <label htmlFor='phone'>Phone</label>
              <input 
                className='form-control' 
                id='phone' 
                placeholder='Enter your phone' 
                type='text'
                name='phone'
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}                
              />
              {formik.touched.phone && formik.errors.phone && <p className='text-red-600'>{formik.errors.phone}</p>}

            </div>
            <div className='password flex flex-col gap-1'>
              <label htmlFor='password'>Password</label>
              <div className='relative' >
              <input 
                className='form-control w-100' 
                id='password' 
                placeholder='Enter your password' 
                type={ "password"}
                name='password'
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur} 
              />
              </div>
              {formik.touched.password && formik.errors.password && <p className='text-red-600'>{formik.errors.password}</p>}
            </div>
            <div className='repassword flex flex-col gap-1'>
              <label htmlFor='repassword'>Repassword</label>
              <input 
                className='form-control' 
                id='repassword' 
                placeholder='confirm your repassword' 
                type='password'
                name='rePassword'
                value={formik.values.rePassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur} 
              />
              {formik.touched.rePassword && formik.errors.rePassword && <p className='text-red-600'>{formik.errors.rePassword}</p>}

            </div>
            <button type='submit' className='btn w-full bg-mainColor text-white border border-mainColor  hover:bg-fuchsia-500 hover:border-fuchsia-500'>
              <span>sign up</span>
            </button>
            
          </form>
        </div>
      </div>
    </main>
    </>
  )
}

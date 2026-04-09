import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as yup from "yup"

export default function LogIn() {
  const passRegex =/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/;
  const navigate = useNavigate();
     function handleLogIn(values) {
      console.log(values);
      setTimeout(() => {
        navigate("/home")
      }, 2000);
     }

  const validationSchema = yup.object({
    email:yup.string().required("*Email is requird").email("Email is invalid"),
    password:yup.string().required("*Password is requird").matches(passRegex , "Write minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"),

  })
  const formik = useFormik({
    initialValues:{
    email:"",
    password:"",
    },
    validationSchema,
    onSubmit: handleLogIn,
  }
   
  );

  return (
    <>
    <main className=''>
      <div className="container mx-auto  py-28 px-4">
        <div className='p-10' >
          <div className="title text-center">
            <h3 className='text-4xl font-semibold pb-2'>log in</h3>
          </div>
          <form action="" className='space-y-3' onSubmit={formik.handleSubmit}>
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
            <div className='password flex flex-col gap-1'>
              <label htmlFor='password'>Password</label>
              <div className='relative' >
              <input 
                className='form-control w-100' 
                id='password' 
                placeholder='Enter your password' 
                type={"password"}
                name='password'
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur} 
              />

              </div>
              {formik.touched.password && formik.errors.password && <p className='text-red-600'>{formik.errors.password}</p>}
            </div>
            <button type='submit' className='btn w-full bg-mainColor text-white border border-mainColor  hover:bg-fuchsia-500 hover:border-fuchsia-500'>
              <span>Log in</span>
            </button>            
          </form>
        </div>
      </div>
    </main>
    </>
  )
}

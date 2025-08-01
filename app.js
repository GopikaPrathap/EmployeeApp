const express=require('express');
const app=express();
const port=4000
const methodOverride = require('method-override');//

app.set('view engine','ejs')

const path=require('path');
app.set('views',path.join(__dirname,'views'))

app.use(express.static('public'))
app.use(methodOverride('_method'));  

const navBar=[
    {link:"/employees",
     name:"Home"
    },
    {link:"/employees/form",
     name:"Add Employee"
    }
]

const empRoutes=require('./routes/employeeRoutes')(navBar);
app.use('/employees',empRoutes)

app.listen(port,()=>{
    console.log(`App is listening at port ${port}`)
})
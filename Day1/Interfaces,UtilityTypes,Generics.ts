interface User{
    userName: string,
    age: number,
    gender: string
}

const Faizan: User={
    userName: 'FaizanMohammad',
    age:45,
    gender: 'Male'
}

const Rehan: Omit<User, 'age'>={
    userName: 'RehanMohammad',
    gender: 'Male'
}

const Ifra: Pick<User, 'userName'>={
    userName: 'IfraThahezeeb'
}

const Sam: Partial<User>={
    userName: 'Sam',
    age:45,
}

interface Employee<T>{
    getSalary:()=>T;
}

const func: Employee<string>={
    getSalary:()=>{
        return "Employee Salary is 45$"
    }
}

type User1='Faizan' | 'Rehan'


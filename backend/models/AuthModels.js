const db = require("../config/db");

const hashedPassword = await bcrypt.hash(password , 10) ;

class Auth{

    async hashPassword(password) {
        return await bcrypt.hash(password, 10);
    }

    async register(name , email , password , role) {

        const hashedPassword = await this.hashPassword(password);

        const [result] = await db.execute(`INSERT INTO users (name , email , hashPass ,  role)
                        VALUES(? , ? , ? , ?)` , 
                        [name , email, hashedPassword , role] 
        ) ;

        return result ;
    }

    async findByEmail(email){

        const [result] = await db.execute(`SELECT * FROM users WHERE email = ? ` ,
                                            [email]);
        
        return row[0] || null ;
    }

    async login(emial , password){

        const isUser = await this.findByEmail(email);

        if(!isUser){
            return null ;
        }

        const isMatch = await bcrypt.compare(password , user.password );

        if(!isMatch){
            return null ;
        }

        // to send the user information to the frontend, but you don't want to send the password.
        //const { password: _, ...safeUser } = user;
        // return safeUser ;

        return  {
            id : user.id ,
            role: user.role
        };
    }

    async forget(email , password){
        
        const isUser = await this.findByEmail(email) ;

        if(!user){
            return null ;
        }

        const hashedPassword = await this.hashPassword(password);

        const result = await db.execute(`UPDATE users SET password = ? WHERE email =?` ,[hashedPassword(password) , email]);

        return {
            id : user.id ,
            role : user.role
        } ;
    }
}

module.exports = new Auth() ;
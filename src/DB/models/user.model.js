import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";

export const UserModel = sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            checkPasswordLength(value){
                if(value.length <=  6){
                    throw new Error("Password must be greater than 6 characters long");
                }
            }
        }
    },
    role: {
        type: DataTypes.ENUM("user", "admin"),
        defaultValue: "user",
    },
    
},{ 
    hooks: {
        beforeCreate(instance){
            function checkNameLength(name){
                if(name.length <=  2){
                    throw new Error("Name must be greater than 2 characters long");
                }
            }
            checkNameLength(instance.name);
        }
    },
    timestamps: true,
    tableName: "users",
    paranoid : true
});
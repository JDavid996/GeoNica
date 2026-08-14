import { StyleSheet } from "react-native";

export default StyleSheet.create({

    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        padding:25,
        backgroundColor:"#eae19d"
    },

    logo:{
        width:170,
        height:170,
        resizeMode:"contain",
        marginBottom:10
    },

    title:{
        fontFamily: "CHOLE",
        fontSize:40,
        fontWeight:"bold",
        color:"#2c412d"
    },

    subtitle:{
        color:"#666",
        fontSize:18,
        marginBottom:35
    },

    input:{
        width:"100%",
        borderWidth:1,
        borderColor:"#DDD",
        borderRadius:12,
        padding:15,
        marginBottom:15,
        fontSize:16,
        backgroundColor:"#d3cc44"
    },

    button:{
        width:"100%",
        backgroundColor:"#2c412d",
        padding:16,
        borderRadius:12,
        alignItems:"center",
        marginTop:10
    },

    buttonText:{
        color:"#fff",
        fontWeight:"bold",
        fontSize:17
    },

    register:{
        marginTop:25,
        color:"#2c412d",
        fontWeight:"600"
    }

});
import { StyleSheet } from "react-native";

export default StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F8F4EC",
        padding: 25,
        paddingTop: 60
    },

    emoji: {
        fontSize: 55,
        textAlign: "center"
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        color: "#0B7A75",
        textAlign: "center",
        marginTop: 10
    },

    subtitle: {
        textAlign: "center",
        color: "#666",
        marginTop: 10,
        marginBottom: 30
    },

    searchBox: {

        backgroundColor: "white",
        borderRadius: 15,
        padding: 15,
        marginBottom: 25,
        elevation: 2

    },

    searchText: {

        color: "#999",
        fontSize: 16

    },

    section: {

        fontWeight: "bold",
        fontSize: 20,
        marginBottom: 15,
        color: "#075E54"

    },

    card: {

        backgroundColor: "white",
        padding: 18,
        borderRadius: 15,
        marginBottom: 15,
        elevation: 2

    },

    logoutButton: {

        marginTop: "auto",
        backgroundColor: "#C0392B",
        padding: 18,
        borderRadius: 15,
        alignItems: "center"

    },

    logoutText: {

        color: "white",
        fontWeight: "bold",
        fontSize: 16

    }

});
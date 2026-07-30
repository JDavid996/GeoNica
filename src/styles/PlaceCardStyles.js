import { StyleSheet } from "react-native";

export default StyleSheet.create({

    card: {

        backgroundColor: "#FFFFFF",

        borderRadius: 18,

        marginHorizontal: 20,

        marginBottom: 20,

        overflow: "hidden",

        elevation: 5,

        shadowColor: "#000",

        shadowOpacity: 0.15,

        shadowRadius: 10,

        shadowOffset: {
            width: 0,
            height: 4,
        },

    },

    image: {
        width: "100%",
        height: 190,
    },

    favorite: {
        position: "absolute",
        top: 15,
        right: 15,
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: "rgba(0,0,0,0.35)",
        justifyContent: "center",
        alignItems: "center",
    },

    imageContainer: {

        height: 170,

        backgroundColor: "#2E8B57",

        justifyContent: "center",

        alignItems: "center",

    },

    content: {

        padding: 16,

    },

    row: {

        flexDirection: "row",

        justifyContent: "space-between",

        alignItems: "center",

    },

    title: {

        fontSize: 20,

        fontWeight: "bold",

        flex: 1,

        color: "#222",

        marginRight: 10,

    },

    rating: {

        flexDirection: "row",

        alignItems: "center",

    },

    ratingText: {

        marginLeft: 5,

        fontWeight: "bold",

    },

    location: {

        flexDirection: "row",

        alignItems: "center",

        marginTop: 10,

    },

    department: {

        marginLeft: 6,

        color: "#555",

    },

    categoryBadge: {

        alignSelf: "flex-start",

        marginTop: 12,

        backgroundColor: "#E6F5EC",

        paddingHorizontal: 12,

        paddingVertical: 6,

        borderRadius: 20,

    },

    categoryText: {

        color: "#2E8B57",

        fontWeight: "600",

    },

    description: {

        marginTop: 12,

        color: "#666",

        lineHeight: 20,

    },

    favorite: {

        position: "absolute",

        right: 15,

        top: 15,

        width: 40,

        height: 40,

        borderRadius: 20,

        backgroundColor: "rgba(0,0,0,0.25)",

        justifyContent: "center",

        alignItems: "center",

    },

});
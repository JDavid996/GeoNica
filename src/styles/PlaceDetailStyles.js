import { StyleSheet } from "react-native";

export default StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },

    imageContainer: {
        width: "100%",
        height: 320,
        position: "relative",
    },

    image: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },

    backButton: {
        position: "absolute",
        top: 50,
        left: 16,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },

    favoriteButton: {
        position: "absolute",
        top: 50,
        right: 16,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },

    content: {
        padding: 20,
    },

    title: {
        fontSize: 30,
        fontWeight: "700",
        color: "#222",
    },

    locationRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10,
    },

    location: {
        marginLeft: 6,
        fontSize: 16,
        color: "#666",
    },

    categoryBadge: {
        alignSelf: "flex-start",
        marginTop: 15,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 15,
        backgroundColor: "#E8F5E9",
    },

    categoryText: {
        color: "#2E8B57",
        fontSize: 13,
        fontWeight: "600",
    },

    ratingContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 18,
    },

    rating: {
        marginLeft: 6,
        fontSize: 18,
        fontWeight: "700",
        color: "#333",
    },

    ratingLabel: {
        marginLeft: 8,
        fontSize: 14,
        color: "#777",
    },

    sectionTitle: {
        marginTop: 28,
        marginBottom: 10,
        fontSize: 21,
        fontWeight: "700",
        color: "#222",
    },

    description: {
        fontSize: 16,
        lineHeight: 25,
        color: "#666",
    },

    map: {
        width: "100%",
        height: 250,
        borderRadius: 18,
        marginTop: 5,
    },

    directionsButton: {
        marginTop: 15,
        height: 52,
        borderRadius: 14,
        backgroundColor: "#2E8B57",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },

    directionsButtonText: {
        marginLeft: 8,
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700",
    },

});
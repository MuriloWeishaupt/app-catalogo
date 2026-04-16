import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    marginTop: 60,
  },

  loading: {
    textAlign: "center",
    marginTop: 20,
  },

  imageContainer: {
    backgroundColor: "#fff",
    alignItems: "center",
    padding: 20,
  },

  image: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },

  card: {
    backgroundColor: "#fff",
    marginTop: 10,
    padding: 15,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,

    elevation: 5,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  price: {
    fontSize: 24,
    color: "green",
    fontWeight: "bold",
  },

  discountBadge: {
    backgroundColor: "red",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  discountText: {
    color: "#fff",
    fontWeight: "bold",
  },

  rating: {
    marginTop: 10,
    fontSize: 14,
  },

  description: {
    marginTop: 10,
    color: "#555",
    lineHeight: 20,
  },

  button: {
    marginTop: 20,
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

});

export default styles;
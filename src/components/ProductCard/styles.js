import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  cardWrapper: {
    flex: 1,
    padding: 5,
  },

  containerCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,

    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,

  },

  cardImage: {
    width: "100%",
    height: 120,
    borderRadius: 8,
  },

  name: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 5,
  },

  price: {
    color: "green",
    marginTop: 3,
    fontWeight: "bold",
  }

});

export default styles;
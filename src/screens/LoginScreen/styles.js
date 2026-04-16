import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

 container: {
   flex: 1,
 },

  topHalf: {
    flex: 1,
    backgroundColor: "#0099ff",
  },

  bottomHalf: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  content: {
    position: "absolute",
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#fff",
  },

  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    color: "#fff",

  },

  loginArea: {
    backgroundColor: "#fff",
    width: "80%",
    height: 300,
    borderRadius: 10,
    borderColor: "#00000032",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },

  label: {
    alignSelf: "flex-start",
    marginBottom: 5,
    fontWeight: "400",
    marginLeft: "10%",
  },

  textInput: {
    width: "80%",
    height: 40,
    borderColor: "#00000032",
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 20,
  },

  loginButton: {
    backgroundColor: "#0099ff",
    color: "#fff",
    width: "80%",
    height: 40,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },

  loginButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },

   error: {
    color: "red",
    marginBottom: 10,
    textAlign: "center",
  },


});

export default styles;
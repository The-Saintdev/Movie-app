import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import movie from "@/app/movie";

interface Movie {
  id: string;
  title: string;
  year: string;
  image: any;
}

const Home = () => {
  const [movies, setMovies] = useState<Movie[]>(movie);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // OMDB API - Use HTTPS!
  const API_KEY = "c929301e";
  const BASE_URL = "https://www.omdbapi.com/";

  const handleMovieSearch = async () => {
    if (!searchTerm.trim()) {
      setMovies(movie);
      setError("");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm.trim())}&type=movie`
      );
      const data = await response.json();

      if (data.Response === "True") {
        const newMovies: Movie[] = data.Search.map((item: any) => ({
          id: item.imdbID,
          title: item.Title,
          year: item.Year,
          image: item.Poster !== "N/A" ? item.Poster : null,
        }));
        setMovies(newMovies);
      } else {
        setError(data.Error || "No movies found. Try another search.");
        setMovies([]);
      }
    } catch (err) {
      console.error("Search error:", err);
      setError("Something went wrong. Please try again.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const renderMovieItem = ({ item }: { item: Movie }) => (
    <View style={styles.movieCard}>
      <View>
        <Image
          source={
            typeof item.image === "string"
              ? { uri: item.image }
              : item.image 
          }
          style={styles.movieImage}
          resizeMode="cover"
        />
      </View>
      <View style={styles.movieInfo}>
        <Text style={styles.movieTitle}>{item.title}</Text>
        <Text style={styles.movieYear}>{item.year}</Text>
        <TouchableOpacity style={styles.viewdetails}>
          <Text style={styles.buttonText}>View Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TextInput
          placeholder="Search for movies..."
          placeholderTextColor="#aaa"
          value={searchTerm}
          onChangeText={setSearchTerm}
          style={styles.input}
          onSubmitEditing={handleMovieSearch}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.button} onPress={handleMovieSearch}>
          <Text style={styles.buttonText}>Search Movies</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#8A63FF" style={{ marginTop: 20 }} />
      ) : error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : movies.length === 0 ? (
        <Text style={styles.errorText}>No movies found. Try another search.</Text>
      ) : (
        <View style={styles.cardbox}>
          <FlatList
            data={movies}
            keyExtractor={(item) => item.id}
            renderItem={renderMovieItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 220 }}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0A071E",
  },
  container: {
    width: "90%",
    alignSelf: "center",
    marginTop: 60,
  },
  input: {
    backgroundColor: "#1F1B38",
    color: "white",
    paddingVertical: 18,
    paddingHorizontal: 15,
    borderRadius: 10,
    fontSize: 18,
  },
  button: {
    marginTop: 30,
    backgroundColor: "#8A63FF",
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "black",
    fontWeight: "900",
    fontSize: 18,
  },
  cardbox: {
    marginTop: 40,
    width: "90%",
    alignSelf: "center",
    flex: 1,
  },
  movieCard: {
    flexDirection: "row",
    marginBottom: 25,
  },
  movieImage: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginRight: 20,
    backgroundColor: "#1F1B38",
  },
  movieInfo: {
    justifyContent: "center",
    gap: 22,
    flex: 1,
  },
  movieTitle: {
    fontSize: 24,
    fontWeight: "300",
    color: "white",
  },
  movieYear: {
    fontSize: 18,
    fontWeight: "100",
    color: "white",
  },
  viewdetails: {
    backgroundColor: "#8A63FF",
    width: "60%",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  errorText: {
    color: "white",
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
  },
});
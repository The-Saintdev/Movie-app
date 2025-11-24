// import movie from "@/app/movie";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Movie {
  id: string | number;
  title: string;
  year: string;
  image: any;
}

const Home = () => {
  const router = useRouter();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // OMDB API - Use HTTPS!
  const API_KEY = "c929301e";
  const BASE_URL = "https://www.omdbapi.com/";

 const fetchCurrentYearMovies = async () => {
      const currentYear = new Date().getFullYear();
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${BASE_URL}?apikey=${API_KEY}&s=movie&type=movie&y=${currentYear}`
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
          // Fallback to default movies if no current year movies found
          setMovies(movies);
        }
      } catch (err) {
        console.error("Fetch error:", err);
        // Fallback to default movies on error
        setMovies(movies);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchCurrentYearMovies();
  }, []);

  const handleMovieSearch = async () => {
    if (!searchTerm.trim()) {
      setMovies([]);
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
      <Image
        source={
          typeof item.image === "string"
            ? { uri: item.image }
            : item.image 
        }
        style={styles.movieImage}
        resizeMode="cover"
      />
      <View style={styles.movieInfo}>
        <View>
          <Text style={styles.movieTitle} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.movieYear}>{item.year}</Text>
        </View>
        <TouchableOpacity 
          style={styles.viewdetails}
          onPress={() => router.push({ pathname: "/details", params: { id: item.id } })}
        >
          <Text style={styles.buttonText}>View Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.headerTitle}>Movie Search</Text>
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Search for movies..."
            placeholderTextColor="#aaa"
            value={searchTerm}
            onChangeText={setSearchTerm}
            style={styles.input}
            onSubmitEditing={handleMovieSearch}
            returnKeyType="search"
          />
          <TouchableOpacity style={styles.searchButton} onPress={handleMovieSearch}>
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#8A63FF" style={{ marginTop: 40 }} />
      ) : error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : movies.length === 0 ? (
        <Text style={styles.errorText}>No movies found. Try another search.</Text>
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderMovieItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      )};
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
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: "row",
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#1F1B38",
    color: "white",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#332E54",
  },
  searchButton: {
    backgroundColor: "#8A63FF",
    paddingHorizontal: 20,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  searchButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  listContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  movieCard: {
    flexDirection: "row",
    backgroundColor: "#151226",
    borderRadius: 16,
    marginBottom: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#2A2640",
  },
  movieImage: {
    width: 120,
    height: 180,
    backgroundColor: "#1F1B38",
  },
  movieInfo: {
    flex: 1,
    padding: 15,
    justifyContent: "space-between",
  },
  movieTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginBottom: 5,
  },
  movieYear: {
    fontSize: 14,
    color: "#aaa",
  },
  viewdetails: {
    backgroundColor: "#8A63FF",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },
  errorText: {
    color: "#aaa",
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },
});
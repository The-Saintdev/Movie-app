import { StyleSheet, Text, View, Image, ActivityIndicator, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams } from 'expo-router'

interface MovieDetails {
  Title: string;
  Year: string;
  Rated: string;
  Genre: string;
  Actors: string;
  Plot: string;
  Poster: string;
  Director: string;
  Runtime: string;
  imdbRating: string;
}

const Details = () => {
  const { id } = useLocalSearchParams();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_KEY = "c929301e";
  const BASE_URL = "https://www.omdbapi.com/";

  useEffect(() => {
    const fetchMovieDetails = async () => {
      if (!id) {
        setError("No movie ID provided");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`
        );
        const data = await response.json();

        if (data.Response === "True") {
          setMovie(data);
        } else {
          setError(data.Error || "Movie not found");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to load movie details");
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#0A071E" }}>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#8A63FF" />
        </View>
      </SafeAreaView>
    );
  }

  if (error || !movie) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#0A071E" }}>
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error || "Movie not found"}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0A071E" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.midbox}>
          <Image
            source={
              movie.Poster && movie.Poster !== "N/A"
                ? { uri: movie.Poster }
                : require("@/assets/images/take care.png")
            }
            style={styles.posterImage}
          />
          <Text style={styles.title}>{movie.Title}</Text>

          {movie.imdbRating && movie.imdbRating !== "N/A" && (
            <View style={styles.ratingContainer}>
              <Text style={styles.ratingText}>⭐ {movie.imdbRating}/10</Text>
            </View>
          )}

          <View style={styles.infoRow}>
            {movie.Rated && movie.Rated !== "N/A" && (
              <Text style={styles.infoText}>Rating: {movie.Rated}</Text>
            )}
            {movie.Runtime && movie.Runtime !== "N/A" && (
              <Text style={styles.infoText}> • {movie.Runtime}</Text>
            )}
          </View>

          {movie.Genre && movie.Genre !== "N/A" && (
            <Text style={styles.detailText}>
              <Text style={styles.label}>Genre: </Text>
              {movie.Genre}
            </Text>
          )}

          {movie.Director && movie.Director !== "N/A" && (
            <Text style={styles.detailText}>
              <Text style={styles.label}>Director: </Text>
              {movie.Director}
            </Text>
          )}

          {movie.Actors && movie.Actors !== "N/A" && (
            <Text style={styles.detailText}>
              <Text style={styles.label}>Actors: </Text>
              {movie.Actors}
            </Text>
          )}

          {movie.Plot && movie.Plot !== "N/A" && (
            <View style={styles.plotContainer}>
              <Text style={styles.label}>Plot:</Text>
              <Text style={styles.plotText}>{movie.Plot}</Text>
            </View>
          )}

          <Text style={styles.yearText}>Year of Release: {movie.Year}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default Details

const styles = StyleSheet.create({
  midbox: {
    width: "90%",
    display: "flex",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 30,
    paddingBottom: 40,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  posterImage: {
    width: "100%",
    height: 500,
    borderRadius: 16,
    backgroundColor: "#1F1B38",
  },
  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "800",
    marginTop: 20,
    textAlign: "center",
  },
  ratingContainer: {
    backgroundColor: "#8A63FF",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 15,
  },
  ratingText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  infoText: {
    color: "#aaa",
    fontSize: 16,
    fontWeight: "400",
  },
  detailText: {
    color: "white",
    fontSize: 16,
    fontWeight: "300",
    marginTop: 10,
    textAlign: "center",
  },
  label: {
    fontWeight: "600",
    color: "#8A63FF",
  },
  plotContainer: {
    marginTop: 25,
    width: "100%",
  },
  plotText: {
    color: "white",
    fontSize: 16,
    fontWeight: "400",
    marginTop: 10,
    lineHeight: 24,
    textAlign: "justify",
  },
  yearText: {
    color: "#8A63FF",
    fontSize: 20,
    fontWeight: "600",
    marginTop: 30,
    alignSelf: "flex-end",
  },
  errorText: {
    color: "#aaa",
    fontSize: 18,
    textAlign: "center",
  },
});
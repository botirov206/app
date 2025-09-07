import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  TextInput,
  ScrollView,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width: screenWidth } = Dimensions.get('window');
const cardWidth = (screenWidth - 48) / 2; // Account for padding and gap

// Mock property data
const mockProperties = [
  {
    id: '1',
    title: 'Modern Downtown Apartment',
    price: 1800,
    location: 'Tashkent Yunusobod Rayon',
    bedrooms: 3,
    bathrooms: 2,
    area: 105,
    isVip: true,
    isFavorite: false,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&crop=center',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da4d6fb?w=800&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&h=600&fit=crop&crop=center',
    ],
    description: 'Beautiful modern apartment in the heart of downtown with stunning city views and premium amenities.',
    amenities: ['Air Conditioning', 'Parking', 'Gym', 'Pool', 'Security'],
    type: 'rent',
  },
  {
    id: '2',
    title: 'Modern Downtown Studio',
    price: 1800,
    location: 'Tashkent Yunusobod Rayon',
    bedrooms: 3,
    bathrooms: 2,
    area: 105,
    isVip: false,
    isFavorite: true,
    image: 'https://images.unsplash.com/photo-1502005229762-cf1b2da4d6fb?w=800&h=600&fit=crop&crop=center',
    images: [
      'https://images.unsplash.com/photo-1502005229762-cf1b2da4d6fb?w=800&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&h=600&fit=crop&crop=center',
    ],
    description: 'Cozy studio apartment perfect for young professionals with modern furnishings and great location.',
    amenities: ['WiFi', 'Kitchen', 'Laundry', 'Heating'],
    type: 'rent',
  },
  {
    id: '3',
    title: 'Modern Downtown Loft',
    price: 1800,
    location: 'Tashkent Yunusobod Rayon',
    bedrooms: 3,
    bathrooms: 2,
    area: 105,
    isVip: false,
    isFavorite: false,
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&h=600&fit=crop&crop=center',
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da4d6fb?w=800&h=600&fit=crop&crop=center',
    ],
    description: 'Spacious loft with high ceilings and industrial design elements, perfect for creative professionals.',
    amenities: ['High Ceilings', 'Parking', 'Balcony', 'Storage'],
    type: 'rent',
  },
  {
    id: '4',
    title: 'Modern Downtown Penthouse',
    price: 1800,
    location: 'Tashkent Yunusobod Rayon',
    bedrooms: 3,
    bathrooms: 2,
    area: 105,
    isVip: true,
    isFavorite: false,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop&crop=center',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da4d6fb?w=800&h=600&fit=crop&crop=center',
    ],
    description: 'Luxury penthouse with panoramic city views and premium finishes throughout.',
    amenities: ['City View', 'Luxury Finishes', 'Concierge', 'Rooftop Access'],
    type: 'sale',
  },
];

interface PropertyCardProps {
  property: any;
  onPress: () => void;
  onFavoritePress: () => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onPress, onFavoritePress }) => {
  return (
    <TouchableOpacity style={[styles.propertyCard, { width: cardWidth }]} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: property.image }} style={styles.propertyImage} />
        {property.isVip && (
          <View style={styles.vipBadge}>
            <Text style={styles.vipText}>VIP</Text>
          </View>
        )}
        <TouchableOpacity style={styles.favoriteButton} onPress={onFavoritePress}>
          <Ionicons 
            name={property.isFavorite ? "heart" : "heart-outline"} 
            size={20} 
            color={property.isFavorite ? "#FF6B6B" : "#FFFFFF"} 
          />
        </TouchableOpacity>
      </View>
      
      <View style={styles.propertyInfo}>
        <Text style={styles.propertyTitle} numberOfLines={1}>
          {property.title}
        </Text>
        <Text style={styles.propertyPrice}>${property.price}</Text>
        <Text style={styles.propertyLocation} numberOfLines={1}>
          {property.location}
        </Text>
        
        <View style={styles.propertyFeatures}>
          <View style={styles.feature}>
            <Ionicons name="bed-outline" size={16} color="#6B46C1" />
            <Text style={styles.featureText}>{property.bedrooms}</Text>
          </View>
          <View style={styles.feature}>
            <Ionicons name="water-outline" size={16} color="#6B46C1" />
            <Text style={styles.featureText}>{property.bathrooms}</Text>
          </View>
          <View style={styles.feature}>
            <Ionicons name="expand-outline" size={16} color="#6B46C1" />
            <Text style={styles.featureText}>{property.area}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function Index() {
  const [properties, setProperties] = useState(mockProperties);
  const [searchQuery, setSearchQuery] = useState('');

  const handlePropertyPress = (property: any) => {
    router.push({
      pathname: '/property/[id]',
      params: { 
        id: property.id,
        propertyData: JSON.stringify(property)
      }
    });
  };

  const handleFavoritePress = (propertyId: string) => {
    setProperties(prev => 
      prev.map(property => 
        property.id === propertyId 
          ? { ...property, isFavorite: !property.isFavorite }
          : property
      )
    );
  };

  const handleProfilePress = () => {
    router.push('/profile');
  };

  const filteredProperties = properties.filter(property =>
    property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    property.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appTitle}>IshonchMulk</Text>
          <Text style={styles.subtitle}>All Properties</Text>
        </View>
        <View style={styles.headerIcons}>
          <Ionicons name="notifications-outline" size={24} color="#333" />
          <Ionicons name="menu-outline" size={24} color="#333" style={{ marginLeft: 16 }} />
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search properties..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      {/* Properties Grid */}
      <FlatList
        data={filteredProperties}
        renderItem={({ item }) => (
          <PropertyCard
            property={item}
            onPress={() => handlePropertyPress(item)}
            onFavoritePress={() => handleFavoritePress(item.id)}
          />
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.propertiesList}
        showsVerticalScrollIndicator={false}
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={24} color="#6B46C1" />
          <Text style={[styles.navText, { color: '#6B46C1' }]}>Title</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="map-outline" size={24} color="#999" />
          <Text style={styles.navText}>Map</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="add-circle-outline" size={28} color="#999" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="chatbubble-outline" size={24} color="#999" />
          <Text style={styles.navText}>Message</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={handleProfilePress}>
          <Ionicons name="person-outline" size={24} color="#999" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 2,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  propertiesList: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  propertyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  imageContainer: {
    position: 'relative',
  },
  propertyImage: {
    width: '100%',
    height: 160,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  vipBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#6B46C1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  vipText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 6,
    borderRadius: 20,
  },
  propertyInfo: {
    padding: 12,
  },
  propertyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  propertyPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  propertyLocation: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  propertyFeatures: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    fontSize: 12,
    color: '#6B46C1',
    marginLeft: 4,
    fontWeight: '500',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 10,
    color: '#999',
    marginTop: 4,
  },
});
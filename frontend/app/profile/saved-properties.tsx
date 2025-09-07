import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Mock saved properties
const mockSavedProperties = [
  {
    id: '1',
    title: 'Modern Downtown Apartment',
    price: 1800,
    location: 'Tashkent Yunusobod Rayon',
    bedrooms: 3,
    bathrooms: 2,
    area: 105,
    isVip: true,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&crop=center',
    type: 'rent',
    savedDate: '2024-01-15',
    ownerName: 'Sarah Johnson',
    ownerPhone: '+998 90 123 45 67',
  },
  {
    id: '2',
    title: 'Luxury Penthouse Suite',
    price: 450000,
    location: 'Tashkent Shaykhantaur District',
    bedrooms: 4,
    bathrooms: 3,
    area: 180,
    isVip: true,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop&crop=center',
    type: 'sale',
    savedDate: '2024-01-10',
    ownerName: 'Michael Chen',
    ownerPhone: '+998 90 987 65 43',
  },
  {
    id: '3',
    title: 'Cozy Studio Near University',
    price: 900,
    location: 'Tashkent Mirzo Ulugbek District',
    bedrooms: 1,
    bathrooms: 1,
    area: 50,
    isVip: false,
    image: 'https://images.unsplash.com/photo-1502005229762-cf1b2da4d6fb?w=800&h=600&fit=crop&crop=center',
    type: 'rent',
    savedDate: '2024-01-08',
    ownerName: 'Alex Rodriguez',
    ownerPhone: '+998 90 555 12 34',
  },
  {
    id: '4',
    title: 'Family House with Garden',
    price: 280000,
    location: 'Tashkent Yashnabad District',
    bedrooms: 5,
    bathrooms: 4,
    area: 220,
    isVip: false,
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&h=600&fit=crop&crop=center',
    type: 'sale',
    savedDate: '2024-01-05',
    ownerName: 'Emily Davis',
    ownerPhone: '+998 90 777 88 99',
  },
];

export default function SavedProperties() {
  const [savedProperties, setSavedProperties] = useState(mockSavedProperties);
  const [filter, setFilter] = useState('all'); // all, rent, sale

  const handleRemoveFromSaved = (propertyId: string) => {
    Alert.alert(
      'Remove from Saved',
      'Are you sure you want to remove this property from your saved list?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => {
            setSavedProperties(prev => prev.filter(p => p.id !== propertyId));
            Alert.alert('Removed', 'Property removed from saved list');
          }
        },
      ]
    );
  };

  const handleContactOwner = (property: any) => {
    Alert.alert(
      'Contact Owner',
      `Contact ${property.ownerName} for "${property.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => Alert.alert('Calling...', `Calling ${property.ownerPhone}`) },
        { text: 'Message', onPress: () => Alert.alert('Messaging...', `Opening chat with ${property.ownerName}`) },
      ]
    );
  };

  const handleViewDetails = (property: any) => {
    router.push({
      pathname: '/property/[id]',
      params: { 
        id: property.id,
        propertyData: JSON.stringify(property)
      }
    });
  };

  const filteredProperties = savedProperties.filter(property => {
    if (filter === 'all') return true;
    return property.type === filter;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Saved Properties</Text>
        <View style={styles.headerRight}>
          <Text style={styles.countText}>{filteredProperties.length}</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <TouchableOpacity 
          style={[styles.filterTab, filter === 'all' && styles.activeFilterTab]}
          onPress={() => setFilter('all')}
        >
          <Text style={[styles.filterText, filter === 'all' && styles.activeFilterText]}>
            All ({savedProperties.length})
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.filterTab, filter === 'rent' && styles.activeFilterTab]}
          onPress={() => setFilter('rent')}
        >
          <Text style={[styles.filterText, filter === 'rent' && styles.activeFilterText]}>
            For Rent ({savedProperties.filter(p => p.type === 'rent').length})
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.filterTab, filter === 'sale' && styles.activeFilterTab]}
          onPress={() => setFilter('sale')}
        >
          <Text style={[styles.filterText, filter === 'sale' && styles.activeFilterText]}>
            For Sale ({savedProperties.filter(p => p.type === 'sale').length})
          </Text>
        </TouchableOpacity>
      </View>

      {filteredProperties.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="heart-outline" size={64} color="#E5E7EB" />
          <Text style={styles.emptyTitle}>No Saved Properties</Text>
          <Text style={styles.emptySubtitle}>
            Properties you save will appear here for easy access
          </Text>
          <TouchableOpacity 
            style={styles.browseButton}
            onPress={() => router.push('/')}
          >
            <Text style={styles.browseButtonText}>Browse Properties</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {filteredProperties.map((property) => (
            <View key={property.id} style={styles.propertyCard}>
              <TouchableOpacity onPress={() => handleViewDetails(property)}>
                <View style={styles.propertyImageContainer}>
                  <Image source={{ uri: property.image }} style={styles.propertyImage} />
                  {property.isVip && (
                    <View style={styles.vipBadge}>
                      <Text style={styles.vipText}>VIP</Text>
                    </View>
                  )}
                  <View style={styles.typeBadge}>
                    <Text style={styles.typeText}>
                      {property.type === 'rent' ? 'RENT' : 'SALE'}
                    </Text>
                  </View>
                </View>

                <View style={styles.propertyDetails}>
                  <View style={styles.propertyHeader}>
                    <Text style={styles.propertyTitle} numberOfLines={1}>
                      {property.title}
                    </Text>
                    <TouchableOpacity 
                      style={styles.heartButton}
                      onPress={() => handleRemoveFromSaved(property.id)}
                    >
                      <Ionicons name="heart" size={20} color="#FF6B6B" />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.propertyPrice}>
                    ${property.price.toLocaleString()}
                    {property.type === 'rent' && <Text style={styles.priceUnit}>/month</Text>}
                  </Text>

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
                      <Text style={styles.featureText}>{property.area}m²</Text>
                    </View>
                  </View>

                  <View style={styles.ownerInfo}>
                    <View style={styles.ownerDetails}>
                      <Text style={styles.ownerLabel}>Owner:</Text>
                      <Text style={styles.ownerName}>{property.ownerName}</Text>
                    </View>
                    <Text style={styles.savedDate}>
                      Saved {formatDate(property.savedDate)}
                    </Text>
                  </View>

                  <View style={styles.propertyActions}>
                    <TouchableOpacity 
                      style={styles.contactButton}
                      onPress={() => handleContactOwner(property)}
                    >
                      <Ionicons name="call-outline" size={16} color="#FFFFFF" />
                      <Text style={styles.contactButtonText}>Contact</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={styles.viewButton}
                      onPress={() => handleViewDetails(property)}
                    >
                      <Ionicons name="eye-outline" size={16} color="#6B46C1" />
                      <Text style={styles.viewButtonText}>View Details</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  headerRight: {
    backgroundColor: '#6B46C1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  countText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  filterTab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  activeFilterTab: {
    backgroundColor: '#6B46C1',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  propertyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  propertyImageContainer: {
    position: 'relative',
  },
  propertyImage: {
    width: '100%',
    height: 200,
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
  typeBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  typeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  propertyDetails: {
    padding: 16,
  },
  propertyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  propertyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  heartButton: {
    padding: 4,
  },
  propertyPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6B46C1',
    marginBottom: 4,
  },
  priceUnit: {
    fontSize: 14,
    color: '#666',
    fontWeight: 'normal',
  },
  propertyLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  propertyFeatures: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 16,
    marginBottom: 12,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  featureText: {
    fontSize: 14,
    color: '#6B46C1',
    fontWeight: '500',
  },
  ownerInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  ownerDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ownerLabel: {
    fontSize: 12,
    color: '#666',
    marginRight: 4,
  },
  ownerName: {
    fontSize: 12,
    color: '#333',
    fontWeight: '600',
  },
  savedDate: {
    fontSize: 12,
    color: '#666',
  },
  propertyActions: {
    flexDirection: 'row',
    gap: 8,
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10B981',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  contactButtonText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  viewButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#6B46C1',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  viewButtonText: {
    fontSize: 14,
    color: '#6B46C1',
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  browseButton: {
    backgroundColor: '#6B46C1',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  browseButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
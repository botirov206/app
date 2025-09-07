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
  Modal,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Mock user properties
const mockUserProperties = [
  {
    id: '1',
    title: 'Luxury Downtown Apartment',
    price: 2500,
    location: 'Tashkent Chilanzar District',
    bedrooms: 4,
    bathrooms: 3,
    area: 150,
    isVip: false,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&crop=center',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da4d6fb?w=800&h=600&fit=crop&crop=center',
    ],
    description: 'Spacious luxury apartment with modern amenities and city views.',
    amenities: ['Air Conditioning', 'Parking', 'Gym', 'Pool', 'Security', 'Balcony'],
    type: 'rent',
    views: 245,
    inquiries: 12,
  },
  {
    id: '2',
    title: 'Modern Family House',
    price: 350000,
    location: 'Tashkent Yashnabad District',
    bedrooms: 5,
    bathrooms: 4,
    area: 200,
    isVip: true,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop&crop=center',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&h=600&fit=crop&crop=center',
    ],
    description: 'Beautiful family house with garden and garage.',
    amenities: ['Garden', 'Garage', 'Security System', 'Modern Kitchen'],
    type: 'sale',
    views: 567,
    inquiries: 28,
  },
  {
    id: '3',
    title: 'Cozy Studio Apartment',
    price: 1200,
    location: 'Tashkent Mirzo Ulugbek District',
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    isVip: false,
    status: 'sold',
    image: 'https://images.unsplash.com/photo-1502005229762-cf1b2da4d6fb?w=800&h=600&fit=crop&crop=center',
    images: [
      'https://images.unsplash.com/photo-1502005229762-cf1b2da4d6fb?w=800&h=600&fit=crop&crop=center',
    ],
    description: 'Perfect for students or young professionals.',
    amenities: ['WiFi', 'Kitchen', 'Laundry'],
    type: 'rent',
    views: 123,
    inquiries: 8,
  },
];

interface VipUpgradeModalProps {
  visible: boolean;
  onClose: () => void;
  property: any;
  onUpgrade: (propertyId: string) => void;
}

const VipUpgradeModal: React.FC<VipUpgradeModalProps> = ({ visible, onClose, property, onUpgrade }) => {
  const vipPrice = 50; // $50 for VIP upgrade

  const handleUpgrade = () => {
    Alert.alert(
      'Confirm VIP Upgrade',
      `Upgrade "${property?.title}" to VIP listing for $${vipPrice}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Upgrade', 
          onPress: () => {
            onUpgrade(property?.id);
            onClose();
            Alert.alert('Success!', 'Your property has been upgraded to VIP status');
          }
        },
      ]
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      transparent={true}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.vipModalContainer}>
          <View style={styles.vipModalHeader}>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.vipModalTitle}>Upgrade to VIP</Text>
            <View style={{ width: 24 }} />
          </View>

          <View style={styles.vipModalContent}>
            <View style={styles.vipBenefits}>
              <Text style={styles.vipBenefitsTitle}>VIP Benefits</Text>
              
              <View style={styles.benefitItem}>
                <Ionicons name="star" size={20} color="#FFD700" />
                <Text style={styles.benefitText}>Featured placement in search results</Text>
              </View>
              
              <View style={styles.benefitItem}>
                <Ionicons name="trending-up" size={20} color="#10B981" />
                <Text style={styles.benefitText}>5x more visibility</Text>
              </View>
              
              <View style={styles.benefitItem}>
                <Ionicons name="flash" size={20} color="#F59E0B" />
                <Text style={styles.benefitText}>Priority customer support</Text>
              </View>
              
              <View style={styles.benefitItem}>
                <Ionicons name="analytics" size={20} color="#6B46C1" />
                <Text style={styles.benefitText}>Advanced analytics</Text>
              </View>
            </View>

            <View style={styles.priceSection}>
              <Text style={styles.priceLabel}>Upgrade Price</Text>
              <Text style={styles.priceAmount}>${vipPrice}</Text>
              <Text style={styles.priceSubtext}>One-time payment for 30 days VIP status</Text>
            </View>

            <TouchableOpacity style={styles.upgradeButton} onPress={handleUpgrade}>
              <Ionicons name="diamond" size={20} color="#FFFFFF" />
              <Text style={styles.upgradeButtonText}>Upgrade to VIP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

interface EditPropertyModalProps {
  visible: boolean;
  onClose: () => void;
  property: any;
  onSave: (propertyData: any) => void;
}

const EditPropertyModal: React.FC<EditPropertyModalProps> = ({ visible, onClose, property, onSave }) => {
  const [title, setTitle] = useState(property?.title || '');
  const [price, setPrice] = useState(property?.price?.toString() || '');
  const [description, setDescription] = useState(property?.description || '');

  const handleSave = () => {
    const updatedProperty = {
      ...property,
      title,
      price: parseInt(price),
      description,
    };
    onSave(updatedProperty);
    onClose();
    Alert.alert('Success!', 'Property updated successfully');
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.modalTitle}>Edit Property</Text>
          <TouchableOpacity onPress={handleSave}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
          <View style={styles.editSection}>
            <Text style={styles.inputLabel}>Property Title</Text>
            <TextInput
              style={styles.textInput}
              value={title}
              onChangeText={setTitle}
              placeholder="Enter property title"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.editSection}>
            <Text style={styles.inputLabel}>Price ($)</Text>
            <TextInput
              style={styles.textInput}
              value={price}
              onChangeText={setPrice}
              placeholder="Enter price"
              placeholderTextColor="#999"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.editSection}>
            <Text style={styles.inputLabel}>Description</Text>
            <TextInput
              style={[styles.textInput, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              placeholder="Enter property description"
              placeholderTextColor="#999"
              multiline
              numberOfLines={4}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

export default function MyProperties() {
  const [properties, setProperties] = useState(mockUserProperties);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [vipModalVisible, setVipModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);

  const handleVipUpgrade = (propertyId: string) => {
    setProperties(prev => 
      prev.map(property => 
        property.id === propertyId 
          ? { ...property, isVip: true }
          : property
      )
    );
  };

  const handleEditProperty = (updatedProperty: any) => {
    setProperties(prev => 
      prev.map(property => 
        property.id === updatedProperty.id 
          ? updatedProperty
          : property
      )
    );
  };

  const handleDeleteProperty = (propertyId: string) => {
    Alert.alert(
      'Delete Property',
      'Are you sure you want to delete this property?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            setProperties(prev => prev.filter(p => p.id !== propertyId));
            Alert.alert('Deleted', 'Property has been deleted successfully');
          }
        },
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#10B981';
      case 'sold': return '#6B7280';
      case 'pending': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Active';
      case 'sold': return 'Sold';
      case 'pending': return 'Pending';
      default: return status;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Properties</Text>
        <TouchableOpacity>
          <Ionicons name="add" size={24} color="#6B46C1" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {properties.map((property) => (
          <View key={property.id} style={styles.propertyCard}>
            <View style={styles.propertyImageContainer}>
              <Image source={{ uri: property.image }} style={styles.propertyImage} />
              {property.isVip && (
                <View style={styles.vipBadge}>
                  <Text style={styles.vipText}>VIP</Text>
                </View>
              )}
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(property.status) }]}>
                <Text style={styles.statusText}>{getStatusText(property.status)}</Text>
              </View>
            </View>

            <View style={styles.propertyDetails}>
              <View style={styles.propertyHeader}>
                <Text style={styles.propertyTitle} numberOfLines={1}>
                  {property.title}
                </Text>
                <Text style={styles.propertyPrice}>
                  ${property.price.toLocaleString()}
                </Text>
              </View>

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

              <View style={styles.propertyStats}>
                <View style={styles.statItem}>
                  <Ionicons name="eye-outline" size={16} color="#666" />
                  <Text style={styles.statText}>{property.views} views</Text>
                </View>
                <View style={styles.statItem}>
                  <Ionicons name="chatbubble-outline" size={16} color="#666" />
                  <Text style={styles.statText}>{property.inquiries} inquiries</Text>
                </View>
              </View>

              <View style={styles.propertyActions}>
                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => {
                    setSelectedProperty(property);
                    setEditModalVisible(true);
                  }}
                >
                  <Ionicons name="create-outline" size={16} color="#6B46C1" />
                  <Text style={styles.actionButtonText}>Edit</Text>
                </TouchableOpacity>

                {!property.isVip && property.status === 'active' && (
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.vipButton]}
                    onPress={() => {
                      setSelectedProperty(property);
                      setVipModalVisible(true);
                    }}
                  >
                    <Ionicons name="diamond-outline" size={16} color="#FFFFFF" />
                    <Text style={[styles.actionButtonText, { color: '#FFFFFF' }]}>Make VIP</Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity 
                  style={[styles.actionButton, styles.deleteButton]}
                  onPress={() => handleDeleteProperty(property.id)}
                >
                  <Ionicons name="trash-outline" size={16} color="#FF3B30" />
                  <Text style={[styles.actionButtonText, { color: '#FF3B30' }]}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      <VipUpgradeModal
        visible={vipModalVisible}
        onClose={() => setVipModalVisible(false)}
        property={selectedProperty}
        onUpgrade={handleVipUpgrade}
      />

      <EditPropertyModal
        visible={editModalVisible}
        onClose={() => setEditModalVisible(false)}
        property={selectedProperty}
        onSave={handleEditProperty}
      />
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
  statusBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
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
    alignItems: 'center',
    marginBottom: 8,
  },
  propertyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  propertyPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6B46C1',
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
  propertyStats: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
    color: '#666',
  },
  propertyActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#6B46C1',
    gap: 4,
  },
  actionButtonText: {
    fontSize: 12,
    color: '#6B46C1',
    fontWeight: '600',
  },
  vipButton: {
    backgroundColor: '#6B46C1',
    borderColor: '#6B46C1',
  },
  deleteButton: {
    borderColor: '#FF3B30',
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  vipModalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  vipModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  vipModalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  vipModalContent: {
    padding: 20,
  },
  vipBenefits: {
    marginBottom: 24,
  },
  vipBenefitsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 12,
  },
  benefitText: {
    fontSize: 16,
    color: '#333',
  },
  priceSection: {
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  priceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6B46C1',
    marginBottom: 4,
  },
  priceSubtext: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6B46C1',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  upgradeButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },

  // Edit Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  cancelText: {
    fontSize: 16,
    color: '#999',
  },
  saveText: {
    fontSize: 16,
    color: '#6B46C1',
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  editSection: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
});
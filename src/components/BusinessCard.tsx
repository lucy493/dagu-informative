import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, ExternalLink } from 'lucide-react';
import { Business } from '../data/businesses';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface BusinessCardProps {
  business: Business;
  index: number;
}

const BusinessCard: React.FC<BusinessCardProps> = ({ business, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={business.image} 
            alt={business.name} 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <Badge className="absolute top-4 right-4 bg-white/90 text-slate-900 hover:bg-white border-none shadow-sm">
            {business.category}
          </Badge>
        </div>
        
        <CardHeader className="pb-2">
          <CardTitle className="text-xl font-bold text-slate-800">{business.name}</CardTitle>
          <CardDescription className="line-clamp-2 text-slate-500 text-sm">
            {business.description}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="flex-grow space-y-3 pb-4">
          <div className="flex items-start gap-2 text-sm text-slate-600">
            <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span>{business.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Phone className="w-4 h-4 text-primary shrink-0" />
            <a href={`tel:${business.phone}`} className="hover:text-primary hover:underline">
              {business.phone}
            </a>
          </div>
        </CardContent>
        
        <CardFooter className="pt-0">
          <Button 
            variant="default" 
            className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-lg flex items-center justify-center gap-2"
            onClick={() => window.open(business.mapsUrl, '_blank')}
          >
            <ExternalLink className="w-4 h-4" />
            Open in Google Maps
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default BusinessCard;
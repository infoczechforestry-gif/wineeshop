import React, { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Target, Star } from "lucide-react"

const filterSections = [
  {
    id: 'region',
    name: 'Region',
    options: [
      { value: 'Znojemská', count: 5 },
      { value: 'Mikulovská', count: 8 },
      { value: 'Slovácká', count: 3 },
      { value: 'Velkopavlovická', count: 6 },
      { value: 'Moldávie', count: 2 },
      { value: 'Bulharsko', count: 1 },
      { value: 'Maďarsko', count: 4 },
      { value: 'Španělsko', count: 7 },
      { value: 'Itálie', count: 9 },
    ],
    type: 'checkbox'
  },
  {
    id: 'color',
    name: 'Barva vína',
    options: [
      { value: 'Bílé', count: 25 },
      { value: 'Červené', count: 18 },
      { value: 'Růžové', count: 7 },
      { value: 'Šumivé', count: 5 },
      { value: 'Oranžové', count: 2 },
    ],
    type: 'radio'
  },
  {
    id: 'price',
    name: 'Cena',
    type: 'slider',
    min: 0,
    max: 1000,
  },
  {
    id: 'variety',
    name: 'Odrůda',
    options: [
      { value: 'Ryzlink rýnský', count: 12 },
      { value: 'Pálava', count: 9 },
      { value: 'Sauvignon', count: 11 },
      { value: 'Müller Thurgau', count: 4 },
      { value: 'Frankovka', count: 6 },
      { value: 'Zweigeltrebe', count: 5 },
      { value: 'André', count: 3 },
    ],
    type: 'checkbox',
    showMore: true,
  },
    {
    id: 'type',
    name: 'Typ',
    options: [
        { value: 'Suché', count: 40 },
        { value: 'Polosuché', count: 15 },
        { value: 'Polosladké', count: 8 },
        { value: 'Sladké', count: 3 },
    ],
    type: 'checkbox'
  },
  {
    id: 'rating',
    name: 'Hodnocení',
    options: [
      { value: '5', count: 15 },
      { value: '4', count: 28 },
      { value: '3', count: 35 },
    ],
    type: 'rating'
  },
];

const RatingFilter = ({ value, count, onCheckedChange, checked }) => {
  const stars = Array(5).fill(0).map((_, i) => (
    <Star key={i} className={`w-5 h-5 ${i < value ? 'text-gold fill-gold' : 'text-gray-300'}`} />
  ));
  return (
    <Label htmlFor={`rating-${value}`} className="flex items-center space-x-3 p-2 rounded-md hover:bg-burgundy/5 cursor-pointer">
      <Checkbox
        id={`rating-${value}`}
        checked={checked}
        onCheckedChange={onCheckedChange}
      />
      <div className="flex items-center gap-2 font-normal text-gray-700">
        <div className="flex">{stars}</div>
        {value < 5 && '+'}
        <span className="text-gray-400 text-sm">({count})</span>
      </div>
    </Label>
  );
};


const ShopFilters = ({ filters, setFilters, onClear, className }) => {
  const [showMore, setShowMore] = useState({});

  const handleCheckboxChange = (sectionId, option, checked) => {
    setFilters(prev => {
      const current = prev[sectionId] || [];
      if (checked) {
        return { ...prev, [sectionId]: [...current, option] };
      } else {
        return { ...prev, [sectionId]: current.filter(item => item !== option) };
      }
    });
  };

  const handleRadioChange = (sectionId, value) => {
    setFilters(prev => ({ ...prev, [sectionId]: value }));
  };

  const handleSliderChange = (value) => {
    setFilters(prev => ({ ...prev, price: value }));
  };
  
  const toggleShowMore = (sectionId) => {
    setShowMore(prev => ({...prev, [sectionId]: !prev[sectionId]}));
  }

  return (
    <aside className={className}>
      <div className="bg-[#F8F8F8] p-8 rounded-2xl">
        <div className="flex justify-between items-center mb-6 pb-4 border-b">
          <h3 className="text-2xl font-bold text-burgundy flex items-center gap-2">
            <Target className="w-6 h-6" />
            Filtry
          </h3>
          <Button variant="link" className="p-0 h-auto text-burgundy hover:underline" onClick={onClear}>Vymazat vše</Button>
        </div>
        <Accordion type="multiple" defaultValue={['region', 'color', 'price', 'variety', 'type', 'rating']} className="w-full">
          {filterSections.map(section => (
            <AccordionItem value={section.id} key={section.id} className="border-b border-gray-200 last:border-b-0">
              <AccordionTrigger className="py-4 text-base font-bold hover:no-underline">{section.name}</AccordionTrigger>
              <AccordionContent className="pt-2">
                {section.type === 'checkbox' && (
                  <div className="space-y-1">
                    {section.options.map(option => (
                      <Label key={option.value} htmlFor={`${section.id}-${option.value}`} className="flex items-center justify-between p-2 rounded-md hover:bg-burgundy/5 cursor-pointer">
                        <div className="flex items-center space-x-3">
                          <Checkbox
                            id={`${section.id}-${option.value}`}
                            checked={filters[section.id]?.includes(option.value) || false}
                            onCheckedChange={(checked) => handleCheckboxChange(section.id, option.value, checked)}
                          />
                          <span className="font-normal text-[15px] text-gray-700 flex-grow">
                            {option.value}
                          </span>
                        </div>
                        <span className="text-gray-400 text-sm">({option.count})</span>
                      </Label>
                    ))}
                    {section.showMore && <Button variant="link" className="p-0 h-auto text-sm mt-2" onClick={() => toggleShowMore(section.id)}>+ Zobrazit více</Button>}
                  </div>
                )}
                {section.type === 'radio' && (
                  <RadioGroup
                    value={filters[section.id] || ''}
                    onValueChange={(value) => handleRadioChange(section.id, value)}
                    className="space-y-1"
                  >
                    {section.options.map(option => (
                      <Label key={option.value} htmlFor={`${section.id}-${option.value}`} className="flex items-center justify-between p-2 rounded-md hover:bg-burgundy/5 cursor-pointer">
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value={option.value} id={`${section.id}-${option.value}`} />
                          <span className="font-normal text-[15px] text-gray-700 flex-grow">{option.value}</span>
                        </div>
                        <span className="text-gray-400 text-sm">({option.count})</span>
                      </Label>
                    ))}
                  </RadioGroup>
                )}
                {section.type === 'slider' && (
                  <div className="px-1 pt-2">
                    <Slider
                      min={0}
                      max={1000}
                      step={50}
                      value={filters.price || [0, 1000]}
                      onValueChange={handleSliderChange}
                    />
                    <div className="flex justify-between text-sm text-gray-600 mt-3">
                      <span>{filters.price ? filters.price[0] : 0} Kč</span>
                      <span>{filters.price ? filters.price[1] : 1000} Kč</span>
                    </div>
                  </div>
                )}
                {section.type === 'rating' && (
                   <div className="space-y-1">
                    {section.options.map(option => (
                      <RatingFilter
                        key={option.value}
                        value={parseInt(option.value)}
                        count={option.count}
                        checked={filters.rating?.includes(option.value) || false}
                        onCheckedChange={(checked) => handleCheckboxChange('rating', option.value, checked)}
                      />
                    ))}
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </aside>
  );
};

export default ShopFilters;
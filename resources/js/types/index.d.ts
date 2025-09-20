import { InertiaLinkProps } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

declare interface BaseUser {
    id: string;
    name: string;
    email: string;
    dateJoined: string;
    imageUrl: string;
}

declare interface UserData extends BaseUser {
    itineraryCreated: number | string;
    status: 'user' | 'admin';
}

declare type User = BaseUser;

declare interface Country {
    name: string;
    coordinates: [number, number];
    value: string;
    openStreetMap?: string;
}

declare interface DropdownItem {
    name: string;
}

declare interface SelectProps {
    data: Country[] | DropdownItem[];
    onValueChange: (value: string) => void;
    id: string;
    label: string;
    placeholder: string;
}

declare interface PillProps {
    text: string;
    bgColor?: string;
    textColor?: string;
}

declare interface Activity {
    time: string;
    description: string;
}

declare interface DayPlan {
    day: number;
    location: string;
    activities: Activity[];
}

declare interface Location {
    city: string;
    coordinates: [number, number];
    openStreetMap: string;
}

export interface ResourceCollection<T> {
    data: T[];
}
export interface PaginatedData<T> {
    data: T[];
    links: PaginationLink;
    meta: PaginationMeta;
}

export interface DataObjects<T>{
    data: T[];
}

export interface MetaLink {
    url: string | null;
    label: string;
    page: number | null;
    active: boolean;
}

export interface PaginationLink {
    first: string;
    last: string | null;
    next: string | null;
    links: string | null;
}
export interface PaginationMeta {
    current_page: number;
    from: number;
    last_page: number;
    links: MetaLink[];
    path: string | null;
    per_page: number;
    to: number;
    total: number;
}
export interface TripType {
    id: number ;
    imageUrls: string[] | null;
    paymentLink: string | null;
    progress: string;
    tripDetail: TripDetail;
    userId: number;
    createdAt: string; // ISO datetime string
    updatedAt: string; // ISO datetime string
    active: boolean;
    featured: boolean;
}

export interface TripPlan {
    id: number;
    name: string;
    description: string;
    country: string;
    duration: number; // number of days
    estimatedPrice: string; // e.g. "$1500"
    budget: string; // e.g. "Mid-range"
    groupType: string; // e.g. "Couple"
    interests: string; // e.g. "Historical Sites"
    travelStyle: string; // e.g. "Adventure"

    imageUrls: string[]; // list of image URLs

    bestTimeToVisit: string[]; // e.g. ['🌸 Spring ...', '☀️ Summer ...']
    weatherInfo: string[]; // e.g. ['☀️ Summer: 15-25°C ...']

    itinerary: ItineraryDay[]; // see below for its type

    location: {
        city: string;
        coordinates: [number, number]; // [latitude, longitude]
        openStreetMap: string; // OSM link
    };
}

export interface ItineraryDay {
    day: string; // e.g. "Day 1"
    activities: string[]; // or a richer type if you break each activity down
}

export interface TripTypeHome {
    id: number | null;
    imageUrls: string[] | null;
    paymentLink: string | null;
    progress: string;
    tripDetail: TripDetail;
    userId: number;
    activities: number;
    createdAt: string; // ISO datetime string
    updatedAt: string; // ISO datetime string
}

interface TripDetail {
    name: string;
    description: string;
    budget: string;
    country: string;
    estimatedPrice: string;
    groupType: string;
    duration: number;
    location: {
        city: string;
        coordinates: [number, number]; // [latitude, longitude]
        openStreetMap: string;
    };
    itinerary: DayPlan[];
    bestTimeToVisit: string[];
    weatherInfo: string[];
    interests: string;
    travelStyle: string;
}
declare interface TripCardProps {
    id: string;
    name: string;
    location: string;
    imageUrl: string;
    tags: string[];
    price: string;
}

declare interface StatsCardType {
    headerTitle: string;
    total: number;
    lastMonthCount: number;
    currentMonthCount: number;
}

declare interface TrendResult {
    trend: 'increment' | 'decrement' | 'no change';
    percentage: number;
}

declare interface DashboardStats {
    totalUsers: number;
    usersJoined: {
        currentMonth: number;
        lastMonth: number;
    };
    userRole: {
        total: number;
        currentMonth: number;
        lastMonth: number;
    };
    totalTrips: number;
    tripsCreated: {
        currentMonth: number;
        lastMonth: number;
    };
}

declare interface CreateTripResponse {
    id?: string;
}

declare interface DestinationProps {
    containerClass?: string;
    bigCard?: boolean;
    activityCount: number;
    rating: number;
    bgImage: string;
    title: string;
}

type GetAllTripsResponse = {
    allTrips: Models.Document[];
    total: number;
};

declare interface UsersItineraryCount {
    imageUrl: string;
    name: string;
    count: number;
}

declare interface TripsInterest {
    imageUrl: string;
    name: string;
    interest: string;
}

declare interface InfoPillProps {
    text: string;
    image: string;
}

declare interface TripFormData {
    country: string;
    travelStyle: string;
    interest: string;
    budget: string;
    duration: number;
    groupType: string;
}

// declare interface Trip  {

// }

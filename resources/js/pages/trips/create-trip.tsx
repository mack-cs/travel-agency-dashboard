import { comboBoxItems, selectItems } from '@/constants';
import { world_map } from '@/constants/world_map';
import AppLayout from '@/layouts/app-layout';
import { cn, formatKey } from '@/lib/utils';
import { trips } from '@/routes';
import { BreadcrumbItem, Country, TripFormData } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { ComboBoxComponent } from '@syncfusion/ej2-react-dropdowns';
import { LayerDirective, LayersDirective, MapsComponent } from '@syncfusion/ej2-react-maps';
import React, { useState } from 'react';
import { toast } from 'sonner';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Trips',
        href: trips.url(),
    },
    {
        title: 'Create Trip',
        href: '',
    },
];
function CreateTrip({ countries }: { countries: Country[] }) {
    const {auth} = usePage().props;

    console.log("Current Token", auth?.token)
    const [formData, setFormData] = useState<TripFormData>({
        country: countries[0]?.name || '',
        travelStyle: '',
        interest: '',
        budget: '',
        duration: 0,
        groupType: '',
    });
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        if (!formData.country || !formData.travelStyle || !formData.interest || !formData.budget || !formData.groupType) {
            setError('Please provide values for all fields');
            setLoading(false);
            return;
        }

        if(formData.duration < 1 || formData.duration > 10){
            setError('Duration must be between 1 and 10 days');
            setLoading(false)
            return;
        }
        try {
            const response = await fetch('http://dashboard.test/api/v1/trips',{
                method: 'POST',
                headers: {'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${auth?.token}`
                },
                body: JSON.stringify({
                    country: formData.country,
                    travelStyle: formData.travelStyle,
                    interests: formData.interest,
                    budget: formData.budget,
                    groupType: formData.groupType,
                    userId: auth?.user?.id,
                    numberOfDays: formData.duration
                })
            });
            if(!response.ok) {
                const errorData = await response.json();
                setError(errorData['error'] || errorData['message'] ||'Failed to create trip');
                toast(errorData['error'] || errorData['message'] ||'Failed to create trip');
                return;
            }
            const result = await response.json();
            router.visit(`/trips/${result.tripId}`, {
                method: 'get',
                // data: {
                //     message: result.message,
                //     progress: result.progress,
                //     listen: true
                // }
            })
        } catch(e){
            // setError( 'Failed to create trip' + );
            toast('Error generating trip');
            console.error('Error generating trip', e);
        } finally {
            setLoading(false)
        }
    };
    const handleChange = (key: keyof TripFormData, value: string | number) => {
        setFormData({ ...formData, [key]: value });
    };

    const countryData = countries?.map((country: Country) => ({
        text: country.name,
        value: country.value,
    }));
    const mapData = [
        {
            country: formData.country,
            color: '#EA382E',
            coordinates: countries.find((c: Country) => c.name === formData.country)?.coordinates || [],
        },
    ];
    return (
        <AppLayout breadcrumbs={breadcrumbs} title="Add a New Trip" description="View and edit AI Generated travel plans">
            <Head title="Trips" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <section className="mt-2.5. wrapper-md.">
                        <form action="" className="trip-form" onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="country">Country</label>
                                <ComboBoxComponent
                                    id="country"
                                    dataSource={countryData}
                                    fields={{ text: 'text', value: 'value' }}
                                    placeholder="Select a Country"
                                    className="combo-box"
                                    change={(e: { value: string | undefined }) => {
                                        if (e.value) {
                                            handleChange('country', e.value);
                                        }
                                    }}
                                    allowFiltering
                                    filtering={(e) => {
                                        const query = e.text.toLowerCase();
                                        e.updateData(
                                            countries
                                                ?.filter((country) => country.name.toLowerCase().includes(query))
                                                .map((country) => ({
                                                    text: country.name,
                                                    value: country.value,
                                                })),
                                        );
                                    }}
                                />
                            </div>
                            <div>
                                <label htmlFor="duration">Duration</label>
                                <input
                                    type="number"
                                    id="duration"
                                    name="duration"
                                    placeholder="Enter a number of days (5,12 ...)"
                                    className="form-input placeholder:text-gray-100"
                                    onChange={(e) => handleChange('duration', e.target.value ? Number(e.target.value) : '')}
                                />
                            </div>
                            {selectItems.map((key) => (
                                <div key={key}>
                                    <label htmlFor={key}>{formatKey(key)}</label>
                                    <ComboBoxComponent
                                        className="combo-box"
                                        id={key}
                                        dataSource={comboBoxItems[key].map((item) => ({
                                            text: item,
                                            value: item,
                                        }))}
                                        fields={{ text: 'text', value: 'value' }}
                                        placeholder={`Select ${formatKey(key)}`}
                                        change={(e: { value: string | undefined }) => {
                                            if (e.value) {
                                                handleChange(key, e.value);
                                            }
                                        }}
                                        allowFiltering
                                        filtering={(e) => {
                                            const query = e.text.toLowerCase();
                                            e.updateData(
                                                comboBoxItems[key]
                                                    ?.filter((item) => item.toLowerCase().includes(query))
                                                    .map((item) => ({
                                                        text: item,
                                                        value: item,
                                                    })),
                                            );
                                        }}
                                    />
                                </div>
                            ))}
                            <div>
                                <label htmlFor="location">Location on the world map</label>
                                <MapsComponent>
                                    <LayersDirective>
                                        <LayerDirective
                                            shapeData={world_map}
                                            dataSource={mapData}
                                            shapePropertyPath="name"
                                            shapeDataPath="country"
                                            shapeSettings={{ colorValuePath: 'color', fill: '#e5e5e5' }}
                                        />
                                    </LayersDirective>
                                </MapsComponent>
                            </div>
                            <div className="h-px w-full bg-gray-200"></div>
                            {error && (
                                <div className="error">
                                    <p>{error}</p>
                                </div>
                            )}
                            <footer className="w-full px-6">
                                <ButtonComponent type="submit" className="button-class !h-12 !w-full" disabled={loading}>
                                    <img
                                        src={`/assets/icons/${loading ? 'loader.svg' : 'magic-star.svg'}`} alt='Loading'
                                        className={cn('size-5', { 'animate-spin': loading })}
                                    />
                                    <span className="p-16-semibold text-white">{loading ? 'Generating ...' : 'Generate Trip'}</span>
                                </ButtonComponent>
                            </footer>
                        </form>
                    </section>
                </div>
            </div>
        </AppLayout>
    );
}

export default CreateTrip;

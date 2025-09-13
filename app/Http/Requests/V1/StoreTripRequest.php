<?php

namespace App\Http\Requests\V1;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreTripRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $user = $this->user();
        return $user != null && $user->tokenCan('create');
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'country'=>['required'],
            'numberOfDays'=>['required','integer','min:1','max:10'], //between 1 and 10
            'travelStyle'=>['string','required'],
            'interests'=>['required',Rule::in([
                    "Food & Culinary",
                    "Historical Sites",
                    "Hiking & Nature Walks",
                    "Beaches & Water Activities",
                    "Museums & Art",
                    "Nightlife & Bars",
                    "Photography Spots",
                    "Shopping",
                    "Local Experiences"
                    ])],
            'budget'=>["required",Rule::in(["Budget", "Mid-range", "Luxury", "Premium"])],
            'groupType'=>["required",Rule::in(["Solo", "Couple", "Family", "Friends", "Business"])],
            'userId'=>['required']
        ];
    }
}

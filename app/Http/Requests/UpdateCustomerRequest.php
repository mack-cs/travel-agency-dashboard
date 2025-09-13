<?php

namespace App\Http\Requests\V1;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCustomerRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $method = $this->method();

        if ($method == 'PUT') {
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
        } else {
            return [
                'country'=>['sometimes','required'],
                'numberOfDays'=>['sometimes','required','integer','min:1','max:10'], //between 1 and 10
                'travelStyle'=>['sometimes','string','required'],
                'interests'=>['sometimes','required',Rule::in([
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
                'budget'=>['sometimes',"required",Rule::in(["Budget", "Mid-range", "Luxury", "Premium"])],
                'groupType'=>['sometimes',"required",Rule::in(["Solo", "Couple", "Family", "Friends", "Business"])],
                'userId'=>['sometimes','required']
            ];
        }
    }
}

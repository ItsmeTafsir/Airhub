const countryCityList = [
  {
    id: 1,
    label: "United States",
    value: "united-states",
    cities: [
      {
        id: 1,
        label: "New York",
        value: "new-york",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193571.43836431382!2d-74.1180851670273!3d40.705825441802154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0x8d76bce2b6d5a7e6!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
      {
        id: 2,
        label: "Los Angeles",
        value: "los-angeles",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d423285.333563879!2d-118.69192027410998!3d34.020161304041846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c7b9be3a3a1f%3A0x37f9e4b9e0b84b19!2sLos%20Angeles%2C%20CA%2C%20USA!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
      {
        id: 3,
        label: "Chicago",
        value: "chicago",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d296886.8465465125!2d-88.01117477818485!3d41.83339248508718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2c6c0cf4fbc3%3A0x1c4f9d87925c7b0!2sChicago%2C%20IL%2C%20USA!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
    ],
  },
  {
    id: 2,
    label: "Canada",
    value: "canada",
    cities: [
      {
        id: 1,
        label: "Toronto",
        value: "toronto",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d288670.7645462361!2d-79.63931939394606!3d43.65348109322514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b2a0f7b2f4cf5%3A0x3e51c29b9d4b8db3!2sToronto%2C%20ON%2C%20Canada!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
      {
        id: 2,
        label: "Vancouver",
        value: "vancouver",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26161.32794241204!2d-123.1385573!3d49.2767651!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54867179e2d5a16b%3A0x5040bcd0b28d740!2sVancouver%2C%20BC%2C%20Canada!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
      {
        id: 3,
        label: "Montreal",
        value: "montreal",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224454.42009446592!2d-73.91850169693707!3d45.50168890284011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cc91a401a3a48d1%3A0x5040bcd0b28d740!2sMontreal%2C%20QC%2C%20Canada!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
    ],
  },
  {
    id: 3,
    label: "United Kingdom",
    value: "united-kingdom",
    cities: [
      {
        id: 1,
        label: "London",
        value: "london",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19801.42804942117!2d-0.1276474!3d51.5073219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761cb3a9f7f04b%3A0xf7a9b8c4c16b0c6!2sLondon%2C%20UK!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
      {
        id: 2,
        label: "Manchester",
        value: "manchester",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d38817.514126531136!2d-2.2426305!3d53.4807593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487bb1bd6c60db17%3A0x7ffccbaa1a62a3!2sManchester%2C%20UK!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
      {
        id: 3,
        label: "Birmingham",
        value: "birmingham",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d38736.91659853237!2d-1.899833!3d52.486243!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4870bc8df1e8c6a1%3A0xd36c59e3e1e7f!2sBirmingham%2C%20UK!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
    ],
  },
  {
    id: 4,
    label: "Australia",
    value: "australia",
    cities: [
      {
        id: 1,
        label: "Sydney",
        value: "sydney",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d33126.85483258542!2d151.2069902!3d-33.8688197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12ae3c1f3d1f5f%3A0x5040bcd0b28d740!2sSydney%2C%20NSW%2C%20Australia!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
      {
        id: 2,
        label: "Melbourne",
        value: "melbourne",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d33064.00350247006!2d144.9631579!3d-37.8136276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f1f3f3f%3A0x5040bcd0b28d740!2sMelbourne%2C%20VIC%2C%20Australia!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
      {
        id: 3,
        label: "Brisbane",
        value: "brisbane",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d33812.83006543396!2d153.0210724!3d-27.4697707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b915a7a1b3a1b%3A0x5040bcd0b28d740!2sBrisbane%20QLD%2C%20Australia!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
    ],
  },
  {
    id: 5,
    label: "India",
    value: "india",
    cities: [
      {
        id: 1,
        label: "Mumbai",
        value: "mumbai",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241316.2289801491!2d72.71413175542058!3d19.082806699131805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
      {
        id: 2,
        label: "Delhi",
        value: "delhi",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14015.76234865811!2d77.2090215!3d28.6139391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd60f02e64bb%3A0xa04b4f9a4e1c8b7!2sNew%20Delhi%2C%20Delhi%2C%20India!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
      {
        id: 3,
        label: "Bangalore",
        value: "bangalore",
        mapUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.007792445265!2d77.5945625!3d12.9715987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670f69c891d%3A0x1a743bfc7f3b8c19!2sBengaluru%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2sbd!4v1754810170271!5m2!1sen!2sbd",
      },
    ],
  },
];

export default countryCityList;

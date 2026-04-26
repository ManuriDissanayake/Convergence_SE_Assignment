package com.assignment.customermanagement.service;

import com.assignment.customermanagement.entity.City;
import com.assignment.customermanagement.entity.Country;
import com.assignment.customermanagement.repository.CityRepository;
import com.assignment.customermanagement.repository.CountryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class MasterDataService {

    @Autowired
    private CountryRepository countryRepository;

    @Autowired
    private CityRepository cityRepository;

    // In-memory cache to minimize DB calls!
    private Map<Long, Country> countryCache = new HashMap<>();
    private Map<Long, City> cityCache = new HashMap<>();

    @PostConstruct
    public void loadMasterData() {
        // This runs once when Spring Boot starts up
        List<Country> countries = countryRepository.findAll();
        for (Country c : countries) {
            countryCache.put(c.getId(), c);
        }

        List<City> cities = cityRepository.findAll();
        for (City c : cities) {
            cityCache.put(c.getId(), c);
        }
        System.out.println("Master Data loaded into memory successfully.");
    }

    public Country getCountry(Long id) {
        return countryCache.get(id); // Gets from memory, no DB call!
    }

    public City getCity(Long id) {
        return cityCache.get(id); // Gets from memory, no DB call!
    }
}
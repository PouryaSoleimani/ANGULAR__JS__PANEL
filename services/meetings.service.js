(function () {
  'use strict'
  var serviceName = 'MeetingsService';
  angular.module('app').service(serviceName, [
    "supabaseClient", "MeetingsGlobal",
    function (supabaseClient, MeetingsGlobal) {
      
      this.getAllMeetings = async function () {
        try {
          const { data, error } = await supabaseClient
            .from('meetings')
            .select('*');
          if (error) {
            console.error('ERROR IN SUPABASE FOR GETTING ALL MEETINGS', error);
            return;
          }
          console.log('ALL MEETINGS DATA', data);
          MeetingsGlobal.setMeetings(data)
          return data;
        } catch (error) {
          console.error('CATCHED ERROR IN GETTING ALL MEETINGS',)
        }
      }

      this.insertNewMetting = async function (meetingObject) {
        try {
          const { data, error } = await supabaseClient
            .from('meetings')
            .insert([{
              title: meetingObject.meetingTitle,
              timehour: meetingObject.timeHour
            }])
            .select();
          if (error) {
            console.error("ERROR IN INSERT NEW MEETING", error);
            return;
          }
          console.log('NEW MEETING INSERTED', data);
          const newMeetingsData = await this.getAllMeetings()
          console.log({ newMeetingsData })
          MeetingsGlobal.setMeetings(newMeetingsData);
          return data;
        } catch (error) {
          console.error('CATCHED ERROR IN INSERT NEW MEETING', error)
        }
      }
    }])
})()